# Interactive profile site

`docs/` contains a complete static portfolio. It uses relative asset paths and works at a domain root or a GitHub Pages project subpath. No backend, dependencies, build step, remote fonts, analytics, or external image services are needed.

For a local preview:

```sh
python3 -m http.server 8080 --directory docs
```

Open http://localhost:8080. The site includes English and Russian (detected from browser preferences, with English fallback); light/dark/system themes; project filters; actual application screenshots; and a collapsible Rust ownership explorer. Preferences persist locally under `den9911:portfolio`. Screenshot counters show local example interactions, not audience statistics. Rust examples are illustrations, not a browser compiler.

To host the root entry point at `https://den9911.github.io/den9911/`, configure this repository’s Pages source to **Deploy from a branch → main → /(root)**. The root `index.html` loads the shared portfolio modules and assets from `docs/`; `/docs/` remains available. The root `.nojekyll` keeps publication static. The existing `main → /docs` source also serves the portfolio, but does not publish the repository-root entry point. Hosting is not enabled by the source commit itself. No third-party deployment account is required. A custom domain can be added separately when available.

`experiments/motion-playground/` is the independent tenth application. Its own README explains how to serve its `public/` directory at a domain root.

Technology logos come from [Devicon](https://github.com/devicons/devicon); the license is retained in `assets/DEVICON-LICENSE` and `docs/assets/DEVICON-LICENSE`. The visual reference was the organization of [d9911’s profile](https://github.com/d9911), not its biography or contact details.

## Social preview and printing

The static page includes Open Graph and Twitter metadata with a locally stored 1200×630 PNG, generated from the accompanying editable SVG. The default social preview is English; changing the page language in the browser does not change crawler metadata. Local metadata and image dimensions were checked; external social crawlers were not tested and can cache older previews.

Use the browser's Print command for a light, readable layout with external links and the activity timestamp. Controls and decorative previews are hidden; charts and content remain visible. English and Russian PDFs were checked in Chromium. Safari and physical printers were not tested.

## Editing the profile

Edit the English and Russian `text` dictionaries in `docs/portfolio.js` for the introduction and `focusItems` for the areas of work. The `projects` array holds the project cards. Both entry points share these modules and `docs/portfolio.css`. Keep static title, description, and social metadata in `index.html` and `docs/index.html` aligned. Asset URLs resolve from the module location, so both pages work under the project subpath.

Language controls include AUTO, EN, and RU. AUTO follows the browser's ordered language preferences; explicit choices take priority and persist locally. Theme follows the operating system by default and can be overridden. No location lookup or translation service is used.

Check preference behavior and existing activity rules with `node --test profile/tests/*.test.mjs`. For a preview of both entry points, run `python3 -m http.server 8080` from the repository root, then open `http://localhost:8080/` and `http://localhost:8080/docs/`.
