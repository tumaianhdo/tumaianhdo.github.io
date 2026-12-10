# frontend/ — glass Download PDF button

A self-contained React 19 + Tailwind v4 + Vite subproject. It is **not** part of the Jekyll
build — it exists only to produce the compiled JS/CSS this site vendors for one element: the
tinted "liquid glass" `Download PDF` button on the résumé page.

See [`docs/adr/0001-react-island-for-glass-download-button.md`](../docs/adr/0001-react-island-for-glass-download-button.md)
for why this subproject exists at all, and GitHub issue #4 for the full feature spec.

## What's here

- `src/components/liquid-glass/` — the `GlassButton` component vendored verbatim from
  [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev) via its shadcn
  registry (`npx shadcn add https://liquidglass.onemorethink.dev/r/button.json`). Per the
  library's own rule, only customise it through props and classes — don't hand-edit these files.
- `src/mount.tsx` — `mountGlassDownloadButton(container)`: the one piece of first-party logic.
  Reads `href`/`target`/`rel`/label/icon off the fallback `<a>` already in a mount container and
  renders `GlassButton` in its place with those same values.
- `src/entry.tsx` — the production entry point. On page load, finds every
  `[data-glass-mount="download-pdf"]` container and calls `mountGlassDownloadButton` on it.
  This is what gets built into the committed bundle.
- `src/main.tsx` — a local-dev-only preview (`npm run dev`) that renders the same fallback
  markup the résumé page ships and mounts it the same way, so the glass look can be checked
  without a Jekyll build.

## Building and committing (manual — no CI runs this)

GitHub Pages builds this site with its native Jekyll builder, which never runs Node/npm, and
there is no `.github/workflows/` in this repo. So whenever `GlassButton`'s usage changes (props,
markup, styling), you must rebuild and commit the output by hand:

```sh
cd frontend
npm install   # first time, or after a dependency change
npm run build
```

This writes straight into the Jekyll site's own `assets/` directory (not `frontend/dist`):

- `assets/js/glass-download-button.js` — an IIFE bundle (React + the component, self-mounting)
- `assets/css/glass-download-button.css` — its Tailwind-compiled styles

Both are loaded from `_layouts/resume.html`. Commit these two files alongside your source change
in `frontend/`. There is no build step enforcing this — if you forget, the live site keeps
serving the previous bundle until the next manual rebuild.

## Testing

```sh
npm test        # vitest run — the mount-function seam (src/mount.test.tsx)
npx tsc -b      # typecheck
npm run lint    # oxlint
```

The only logic this feature adds is the mount function, so that's the only thing under test —
see the "Testing Decisions" section of issue #4 for why `GlassButton`'s internals and the
unchanged Jekyll/Liquid templating are explicitly out of scope for tests here.
