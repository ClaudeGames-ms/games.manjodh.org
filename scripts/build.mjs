#!/usr/bin/env node
// Builds the lobby into dist/ and pulls in every live game.
//   npm run build
// For each live game in games.json: runs `npm run <buildScript>` in the game's repo,
// then copies <outDir> into dist/<slug>/. Any failure aborts and removes dist/.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { versionAssets } from './version-assets.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { site, games } = JSON.parse(readFileSync(join(root, 'games.json'), 'utf8'));

const fail = (msg) => {
  rmSync(dist, { recursive: true, force: true });
  console.error(`\nBUILD FAILED: ${msg}\n`);
  process.exit(1);
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, 'assets'), { recursive: true });

// 1. Hashed lobby assets.
const asset = (srcRel, name) => {
  const src = join(root, srcRel);
  if (!existsSync(src)) fail(`missing asset ${srcRel}`);
  const buf = readFileSync(src);
  const ext = name.slice(name.lastIndexOf('.'));
  const hashed = `${name.slice(0, -ext.length)}-${createHash('sha256').update(buf).digest('hex').slice(0, 8)}${ext}`;
  writeFileSync(join(dist, 'assets', hashed), buf);
  return `/assets/${hashed}`;
};
const cssUrl = asset('src/style.css', 'style.css');
const favicon = asset('src/favicon.svg', 'favicon.svg');
const ogPath = asset('src/og.png', 'og.png');

// 2. Games: build and copy.
const live = games.filter((g) => g.status === 'live');
for (const g of live) {
  const repo = resolve(root, g.repo);
  if (!existsSync(join(repo, 'package.json'))) fail(`${g.slug}: repo not found at ${repo}`);
  console.log(`\n> building ${g.slug} (${g.buildScript}) in ${repo}`);
  const r = spawnSync('npm', ['run', g.buildScript], { cwd: repo, stdio: 'inherit' });
  if (r.status !== 0) fail(`${g.slug}: "npm run ${g.buildScript}" exited with ${r.status}`);
  const out = join(repo, g.outDir);
  if (!existsSync(join(out, 'index.html'))) fail(`${g.slug}: expected ${out}/index.html after build`);
  cpSync(out, join(dist, g.slug), { recursive: true });
  try { console.log(`${g.slug}: ${versionAssets(join(dist, g.slug)).name}`); } catch (e) { fail(`${g.slug}: ${e.message}`); }
  // Card art: prefer the game's own share image, else the committed fallback crop.
  const og = join(repo, 'public/og.png');
  g._image = existsSync(og) ? (cpSync(og, join(root, '.tmp-card.png')), asset('.tmp-card.png', `card-${g.slug}.png`)) : asset(g.image, `card-${g.slug}.png`);
  rmSync(join(root, '.tmp-card.png'), { force: true });
}

// 3. Pages.
const head = (title, desc, path, { index = true } = {}) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#7a1226" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1a0a0f" media="(prefers-color-scheme: dark)">
${index ? '' : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${site.url}${path}">
<link rel="icon" href="${favicon}" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}${ogPath}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${site.url}${ogPath}">
<link rel="stylesheet" href="${cssUrl}">
</head>`;

// No personal name on the site (21 Dec 2026). The footer only points at the public repo, for anyone who wants to help.
const footer = site.repo ? `<footer><div class="wrap">This site is open source. Found a bug or have an idea? <a href="${site.repo}">Contribute on GitHub</a></div></footer>` : '';

const card = (g) => `<article class="game">
  <figure class="art"><img src="${g._image}" alt="${esc(g.imageAlt)}" width="1200" height="630" loading="eager"></figure>
  <div class="body">
    <h3>${esc(g.title)}</h3>
    <p class="tagline">${esc(g.tagline)}</p>
    <p class="desc">${esc(g.description)}</p>
    <ul class="tags" aria-label="Tags">${g.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <a class="play" href="/${g.slug}/" aria-label="Play ${esc(g.title)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13l11-6.5z"/></svg>Play</a>
  </div>
</article>`;

const index = `${head(site.name, site.description, '/')}
<body>
<a class="skip" href="#games">Skip to games</a>
<header class="hero">
  <div class="garland" aria-hidden="true"></div>
  <div class="wrap">
    <p class="eyebrow">Play in your browser</p>
    <h1>${esc(site.name)}</h1>
    <p class="promise">${esc(site.promise)}</p>
  </div>
</header>
<main id="games" class="wrap">
  <h2>Games</h2>
  ${live.map(card).join('\n  ')}
  <section class="soon" aria-label="More games on the way">
    <h3>More games on the way</h3>
    <p>New ones will show up right here.</p>
  </section>
</main>
${footer}
</body>
</html>
`;
writeFileSync(join(dist, 'index.html'), index);

const notFound = `${head(`Not found | ${site.name}`, 'This page does not exist.', '/404', { index: false })}
<body>
<main class="notfound">
  <h1>404</h1>
  <p>That page wandered off with the baraat.</p>
  <a class="play" href="/">Back to the games</a>
</main>
${footer}
</body>
</html>
`;
writeFileSync(join(dist, '404.html'), notFound);

// 4. Sitemap and robots.
const urls = ['/', ...live.map((g) => `/${g.slug}/`)];
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`\nBuilt dist/ with ${live.length} game(s): ${live.map((g) => g.slug).join(', ')}`);
