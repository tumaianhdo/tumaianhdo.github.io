---
status: accepted
---

# React island, built locally and committed as a static artifact, for the glass Download PDF button

The résumé page's "Download PDF" button is being given a tinted glass look using the real `GlassButton` component from [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev), which only ships as React 19 + Tailwind v4. This site is pure Jekyll with no JS build tooling, and deploys via GitHub Pages' native Jekyll builder — there's no `.github/workflows/` and that builder never runs Node/npm, so any React/Tailwind output has to already exist as static files before the Jekyll build sees them.

We decided to build this one component locally in a self-contained `frontend/` subproject (React + Tailwind + Vite) and commit the compiled JS/CSS straight into `assets/`, following the same pattern this repo already uses for other vendored JS (`assets/js/jquery.dlmenu.min.js`, `wow.min.js`, etc.). Jekyll passes the bundle through untouched; nothing about the existing deploy changes.

## Considered Options

- **Build artifacts committed to git (chosen)**: no deploy change, consistent with existing vendored-JS precedent in this repo; the tradeoff is a manual `npm run build` step to remember whenever the component changes.
- **A new GitHub Actions workflow** that runs `npm run build` then `jekyll build` and deploys `_site`: cleaner (no committed build output), but introduces CI infrastructure this repo has never had, for the sake of a single button.
- **A CDN/no-build recreation** (React UMD + Babel-standalone JSX, Tailwind Play CDN): avoids a build step entirely, but contradicts the library's own requirements (it ships `.tsx` expecting a real bundler and Tailwind v4's JIT build, not a CDN runtime compiler meant for prototyping) — this would mean reimplementing the component's look rather than using the real thing.

## Consequences

This is the first non-Jekyll build step in the repo. `frontend/` needs its own README spelling out that its output must be rebuilt and committed by hand whenever the `GlassButton` usage changes — there is no CI enforcing this. If this pattern is reused for more than the one button it was introduced for, revisit whether a real CI pipeline (the rejected GitHub Actions option) is worth the tradeoff at that point.
