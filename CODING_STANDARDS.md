# Coding Standards

Conventions for this Jekyll site, captured because they aren't obvious from the code or config alone. Scoped to what this repo has actually gotten wrong before — not a generic style guide.

## Asset and page URLs: always use Jekyll's URL filters

Never hand-join `{{ site.url }}` with a path (`{{ site.url }}/{{ site.avatar }}`, `{{ site.url }}/{{ page.next }}`). Use the built-in Liquid filters instead:

- `{{ path | absolute_url }}` for anything that must be a full URL (meta tags, og:image, twitter:image, favicon).
- `{{ path | relative_url }}` for same-site links where a root-relative path is enough.

**Why**: a hand-joined path is easy to omit by accident. A bare `{{ site.avatar }}` with no prefix resolves relative to the *current page's own path* in a real browser — it works on `/` and 404s on `/about/`. This has already shipped once (commit `ab3c3a4`, fixed in the asset-URL seam refactor). The filters make the omission structurally impossible: the call site can't "forget" the join because there's no manual string op to forget.

## Delete code, don't comment it out

If markup or logic isn't live, remove it. Don't leave it as an HTML/Liquid comment "in case it's needed later" — git history already is that record (`git show <sha> -- <path>` or `git log -p -- <path>`).

**Why**: `_includes/nav.html` once carried 90 lines of commented-out dead markup (an unused social-link submenu) sitting next to 10 live lines, with no visual distinction between the two. That ambiguity directly caused same-day commit thrash — one commit revived part of the dead block, the next commit removed it again.

## One layout, one reason to change

When two layouts or includes share an identical skeleton and differ only in the inner item markup, that's duplication, not two real variants. Collapse into one layout with the varying part factored into a partial selected by front matter, rather than maintaining two near-identical files that have to be edited in lockstep.

## Data-driven content lives in `_data/*.yml`

Navigation links, experience entries, education entries, and publications are driven by `_data/navigation.yml`, `_data/experiences.yml`, `_data/educations.yml`, and `_data/publications.yml`, looped over in the corresponding layout. Add new entries there, not as hardcoded markup in a layout or include.
