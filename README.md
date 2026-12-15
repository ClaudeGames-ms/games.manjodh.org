# games.manjodh.org

Lobby for Manjodh's web games. `/` is the lobby, each game lives at `/<slug>/` (first: `/shaadi-dash/`).
Plain HTML and CSS, no framework, no runtime JS. Static output in `dist/` is committed and served by Vercel with no build step.

## Layout

- `games.json`: site name/promise (one place, placeholder brand) and the games registry (slug, title, tagline, description, repo, buildScript, outDir, image, tags, status).
- `scripts/build.mjs`: builds `dist/`.
- `scripts/serve.mjs`: tiny static server (`npm run preview`, port 4400).
- `src/`: stylesheet, favicon, OG image, fallback card art.
- `vercel.json`: no framework, `dist` output, clean URLs, long cache for `/assets/` and `/<slug>/assets/`, short cache for HTML. No noindex.

## Build

`npm run build` does, for each game with `status: "live"`:
1. runs `npm run build:site` in the game repo (sibling folder, e.g. `../shaadi-dash`),
2. copies its `dist-site/` into `dist/<slug>/`,
3. uses the game's `public/og.png` as the card art if present, else the fallback in `src/`.

It then writes the lobby, `404.html`, `sitemap.xml` and `robots.txt`. A failed game build or missing output aborts and deletes `dist/`.

To add a game: add an entry to `games.json` (it must serve under `/<slug>/` via `--base=/<slug>/`), then build.

## Release

`npm run release` = build, `git add -A dist`, commit, `git push`. Run it only once the remote exists and deployment is approved.

## Deploy (one time, not done yet)

1. Create the GitHub repo `manjodh-org/games.manjodh.org` and add it: `git remote add origin git@github.com:manjodh-org/games.manjodh.org.git`; `git push -u origin main`.
2. Vercel: import that repo as a new project. Framework preset Other, leave build and install commands empty, output directory `dist` (all set by `vercel.json`).
3. Add the domain `games.manjodh.org` to the Vercel project.
4. DNS for manjodh.org: add a CNAME record `games` pointing to `cname.vercel-dns.com` (or the value Vercel shows).
5. Confirm the brand name in `games.json` (`site.name`) before sharing widely, then rebuild.
