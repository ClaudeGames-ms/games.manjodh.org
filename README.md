# games.manjodh.org

**Claude Games**: free games that run in the browser. Nothing to install.

Live at **https://games.manjodh.org**. `/` is the lobby, and each game lives at `/<slug>/`.

| Game | Path | Status |
|---|---|---|
| Desi Trucker: Pindan Wale | [/desi-trucker](https://games.manjodh.org/desi-trucker) | Live |
| Shaadi Dash, Rishtedaar Seating, Golgappa Rush | | On hold |

Want to help? See [CONTRIBUTING.md](CONTRIBUTING.md). Found a bug? [Open an issue](https://github.com/ClaudeGames-ms/games.manjodh.org/issues).

## How it works

- Plain HTML and CSS, no framework. One screen: a strip of places along the foot changes the picture behind it, and Play opens the game there (`src/lobby.js`; without JS, Play opens the game as it was left).
- `dist/` is the finished site and is committed. Vercel serves it as-is, with no build step on the server (`vercel.json`). `.vercelignore` uploads only `dist/` and `vercel.json`.
- `games.json` holds the site name and the games list (slug, title, tagline, description, repo, build script, output folder, status, and `scenes`: the places on the front page, each with what it writes to the game's saved choice). Only games with `status: "live"` are built and listed.

| Path | What it is |
|---|---|
| `scripts/build.mjs` | Builds `dist/`: each live game, then the lobby, 404, sitemap and robots |
| `scripts/serve.mjs` | Small static server for `npm run preview` (port 4400) |
| `src/` | Lobby stylesheet, script, font (Mona Sans, SIL Open Font License), favicon, share image |
| `src/scenes/` | Screenshots of the games, four sizes of each: `wide`, `mid`, `tall`, `thumb` |
| `vercel.json` | Clean URLs, long cache for hashed `assets/`, short cache for HTML |

## Build

`npm run build` does this for each live game:

1. runs the game's `buildScript` (for example `npm run build:site`) in its repo, a sibling folder such as `../desi-trucker`;
2. copies the game's output folder into `dist/<slug>/`.

It then writes the lobby, `404.html`, `sitemap.xml` and `robots.txt`. If any game fails to build, the build stops and deletes `dist/`.

`npm run build:lobby` writes only the front page, `404.html`, `sitemap.xml` and `robots.txt`, and leaves the games in `dist/` as they are.

To add a game: add it to `games.json` with `status: "live"` and at least one scene, and put its four pictures in `src/scenes/`. The game must build for the `/<slug>/` path (`--base=/<slug>/`). Then run the build.

## Release

`npm run release` runs the build, commits `dist/`, pushes to GitHub, and deploys to Vercel production (`vercel deploy --prod`). It needs the Vercel CLI, logged in to the `manjodh-org` team. The project is `games-manjodh-org`, and the custom domain is `games.manjodh.org` (a CNAME to Vercel).

## Licence

The site code is MIT (see [LICENSE](LICENSE)). The 3D models, textures, sounds and libraries inside each game keep their own licences, listed in that game's `CREDITS.md`.
