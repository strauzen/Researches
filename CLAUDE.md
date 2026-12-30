# Researches

Monorepo of AI-made research on hobby topics. Each top-level folder except `assets/` is one research, served by GitHub Pages from `main` at `https://strauzen.github.io/Researches/<folder>/`. A push to `main` is a release.

## Rules for every research

- Agree the selection rules with the owner before researching or building.
- Freeze the sources at a date and state it, so the same rules give the same result.
- Every figure needs a source link. Label estimates with who made them. Keep "checked and missed" separate from "not checked".
- List what could not be verified on the page and in the research's README.
- Do not copy covers, characters, logos or long passages from sources. Covers may be shown from a service whose terms allow it (Open Library), by its image address, with a link back. Never save the image files here.

## Rules for every page

- One self-contained `index.html`: styles, scripts and fonts inline, no requests to other sites. The one exception is cover images, and the page must still work when they do not load.
- Works from 360px wide with no sideways scroll, in light and dark, by touch and keyboard. No text under 13px, touch targets 44px.
- Never show meaning by colour alone.
- Include a title, description, canonical URL, Open Graph tags, `preview.png` (1200×630) and a `<noscript>` version of the main content.

## Editing

- `<research>/index.html` is generated. Edit `src/` and rebuild, then commit both.
- `franco-belgian-comics`: `node franco-belgian-comics/src/build.mjs` (Node 21 or later, no packages). It fails if an author has no series or a sales figure has no source. The field order is documented at the top of each list in `src/data.js`.
- The page checks the scoring rules when it loads and throws if a listed author passes no test, so open it once after changing data.
- After changing the number of authors or series, update the count in the description tags in `src/template.html`.

## Adding a research

1. Create `<short-topic-name>/` with `index.html`, `preview.png`, `README.md` and `src/`.
2. Add it to the home page `index.html`, the table in `README.md`, and `sitemap.xml`.
