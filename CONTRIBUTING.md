# Contributing

Thanks for wanting to help. This repo is the lobby for [games.manjodh.org](https://games.manjodh.org): the home page that lists the games, plus the built copy of each game that the site serves.

## Report a bug or suggest an idea

[Open an issue](https://github.com/ClaudeGames-ms/games.manjodh.org/issues). For a game bug, say:

- which game, and what you did just before it went wrong;
- your device and browser (for example "Android, Chrome" or "MacBook, Safari");
- a screenshot if you can.

Ideas for new games, levels or desi details are welcome as issues too.

## Change the lobby

The lobby is plain HTML and CSS with no framework.

- `src/style.css`: the lobby's look.
- `scripts/build.mjs`: writes the home page, 404 page, sitemap and robots file.
- `games.json`: the site name and the list of games.

To look at the site locally: `npm run preview`, then open http://localhost:4400. This serves the committed `dist/` folder.

`npm run build` regenerates `dist/` but also rebuilds every live game from its own repo, which sits next to this one. Those repos are not public yet, so outside contributors can't run the full build. Edit `src/` or `scripts/`, describe the change in the pull request, and a maintainer will rebuild.

## The games themselves

Game source code lives in separate repos that are not public yet. Until they are, report game bugs here as issues.

## Rules for content

- Family-friendly.
- No real brands, logos or number plates, and no copies of existing games.
- Any model, texture, sound or font you add must be CC0, CC-BY, MIT, Apache, BSD or zlib, and credited. No NC or ND licences, nothing ripped from other games, and no AI-generated assets.

By contributing you agree that your contribution is licensed under the MIT licence in [LICENSE](LICENSE).
