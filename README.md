# games.manjodh.org

**Desi Games**: quick desi games that play in the browser. No install.

Live at **https://games.manjodh.org**. `/` is the lobby, and each game lives at `/<slug>/`.

| Game | Path | Status |
|---|---|---|
| Desi Trucker: Pindan Wale | [/desi-trucker](https://games.manjodh.org/desi-trucker) | Live |
| Shaadi Dash, Rishtedaar Seating, Golgappa Rush | | On hold |

Want to help? See [CONTRIBUTING.md](CONTRIBUTING.md). Found a bug? [Open an issue](https://github.com/ClaudeGames-ms/games.manjodh.org/issues).

## How it works

- Plain HTML and CSS, no framework and no runtime JS in the lobby.
- `dist/` is the finished site and is committed. Vercel serves it as-is, with no build step on the server (`vercel.json`). `.vercelignore` uploads only `dist/` and `vercel.json`.
- `games.json` holds the site name and the games list (slug, title, tagline, description, repo, build script, output folder, card image, tags, status). Only games with `status: "live"` are built and listed.

| Path | What it is |
|---|---|
| `scripts/build.mjs` | Builds `dist/`: each live game, then the lobby, 404, sitemap and robots |
| `scripts/serve.mjs` | Small static server for `npm run preview` (port 4400) |
| `src/` | Lobby stylesheet, favicon, share image, fallback card art |
| `vercel.json` | Clean URLs, long cache for hashed `assets/`, short cache for HTML |

## Build

`npm run build` does this for each live game:

1. runs the game's `buildScript` (for example `npm run build:site`) in its repo, a sibling folder such as `../desi-trucker`;
2. copies the game's output folder into `dist/<slug>/`;
3. uses the game's `public/og.png` as its card art, or the fallback in `src/`.

It then writes the lobby, `404.html`, `sitemap.xml` and `robots.txt`. If any game fails to build, the build stops and deletes `dist/`.

To add a game: add it to `games.json` with `status: "live"`. The game must build for the `/<slug>/` path (`--base=/<slug>/`). Then run the build.

## Release

`npm run release` runs the build, commits `dist/`, pushes to GitHub, and deploys to Vercel production (`vercel deploy --prod`). It needs the Vercel CLI, logged in to the `manjodh-org` team. The project is `games-manjodh-org`, and the custom domain is `games.manjodh.org` (a CNAME to Vercel).

## Licence

The site code is MIT (see [LICENSE](LICENSE)). The 3D models, textures, sounds and libraries inside each game keep their own licences, listed in that game's `CREDITS.md`.
