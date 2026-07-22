# AGENTS.md

## Cursor Cloud specific instructions

This repository is a static personal profile page (a GitHub Pages user site). It is plain HTML + CSS with no JavaScript, no build step, no package manager, no tests, and no linter.

- Entry point: `index.html`, styled by `css/style.css`, with favicons under `images/`.
- No dependencies to install; the update script is a no-op.
- To run locally in development, serve the repo root over HTTP, e.g. `python3 -m http.server 8000` from `/workspace`, then open `http://localhost:8000/`. You can also open `index.html` directly in a browser.
- There is nothing to lint, test, or build. Deployment is handled automatically by GitHub Pages from the repo root.
- The page loads the `Ubuntu Mono` font from the Google Fonts CDN; if the CDN is unreachable the page still renders with a fallback font.
