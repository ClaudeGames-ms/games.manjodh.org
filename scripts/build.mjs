#!/usr/bin/env node
// Builds the lobby into dist/ and pulls in every live game.
//   npm run build          the lobby and every live game: runs `npm run <buildScript>` in the game's repo, then copies <outDir> into dist/<slug>/. Any failure aborts and removes dist/.
//   npm run build:lobby    the front page, 404, sitemap and robots only. The games already in dist/ are left exactly as they are.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { versionAssets } from './version-assets.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const lobbyOnly = process.argv.includes('--lobby');
const { site, games } = JSON.parse(readFileSync(join(root, 'games.json'), 'utf8'));

const fail = (msg) => {
  if (!lobbyOnly) rmSync(dist, { recursive: true, force: true });
  console.error(`\nBUILD FAILED: ${msg}\n`);
  process.exit(1);
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

rmSync(lobbyOnly ? join(dist, 'assets') : dist, { recursive: true, force: true });
mkdirSync(join(dist, 'assets'), { recursive: true });

// 1. Hashed lobby assets.
const asset = (srcRel, name, change = (b) => b) => {
  const src = join(root, srcRel);
  if (!existsSync(src)) fail(`missing asset ${srcRel}`);
  const buf = change(readFileSync(src));
  const ext = name.slice(name.lastIndexOf('.'));
  const hashed = `${name.slice(0, -ext.length)}-${createHash('sha256').update(buf).digest('hex').slice(0, 8)}${ext}`;
  writeFileSync(join(dist, 'assets', hashed), buf);
  return `/assets/${hashed}`;
};
const fontUrl = asset('src/fonts/mona-sans.woff2', 'mona-sans.woff2');
const cssUrl = asset('src/style.css', 'style.css', (b) => Buffer.from(b.toString().replace('__FONT__', fontUrl)));
const jsUrl = asset('src/lobby.js', 'lobby.js');
const favicon = asset('src/favicon.svg', 'favicon.svg');
const ogPath = asset('src/og.jpg', 'og.jpg');

// 2. Games: build and copy.
const live = games.filter((g) => g.status === 'live');
for (const g of live) {
  if (lobbyOnly) { if (!existsSync(join(dist, g.slug, 'index.html'))) fail(`${g.slug} is not in dist/: run the full build once`); continue; }
  const repo = resolve(root, g.repo);
  if (!existsSync(join(repo, 'package.json'))) fail(`${g.slug}: repo not found at ${repo}`);
  console.log(`\n> building ${g.slug} (${g.buildScript}) in ${repo}`);
  const r = spawnSync('npm', ['run', g.buildScript], { cwd: repo, stdio: 'inherit' });
  if (r.status !== 0) fail(`${g.slug}: "npm run ${g.buildScript}" exited with ${r.status}`);
  const out = join(repo, g.outDir);
  if (!existsSync(join(out, 'index.html'))) fail(`${g.slug}: expected ${out}/index.html after build`);
  cpSync(out, join(dist, g.slug), { recursive: true });
  try { console.log(`${g.slug}: ${versionAssets(join(dist, g.slug)).name}`); } catch (e) { fail(`${g.slug}: ${e.message}`); }
}

// 3. Pages.
const head = (title, desc, path, { index = true } = {}) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0a1a20">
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
<link rel="preload" href="${fontUrl}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${cssUrl}">
</head>`;

// The places of every live game, in the order of games.json. Each has four pictures in src/scenes/ (screenshots of the game): wide, mid, tall for an upright phone, and a thumb.
const scenes = live.flatMap((g) => g.scenes.map((s) => {
  const pic = (size) => asset(`src/scenes/${s.id}-${size}.webp`, `${s.id}-${size}.webp`);
  return { title: g.lobbyTitle ?? g.title, name: s.name, line: s.line, focus: s.focus, href: `/${g.slug}/`, save: g.save, start: s.start, road: !!s.road, wide: pic('wide'), mid: pic('mid'), tall: pic('tall'), thumb: pic('thumb') };
}));

const mark = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#ffc21a"/><path d="M22 15v34l29-17z" fill="#1c1503"/><path d="M8 0h9L13 64H4z" fill="#1c1503"/></svg>';
// No personal name on the site (21 Dec 2026). The link only points at the public repo, for anyone who wants to help.
const top = `<header>
  <a class="brand" href="/">${mark}${esc(site.name)}</a>
  ${site.repo ? `<a class="source" href="${site.repo}">GitHub</a>` : ''}
</header>`;
const world = (s) => `<div class="world" aria-hidden="true"><picture style="display:contents">
  <source media="(max-aspect-ratio: 4/5)" srcset="${s.tall}"><source media="(min-width: 1701px), (min-resolution: 1.5dppx) and (min-width: 860px)" srcset="${s.wide}">
  <img class="on" src="${s.mid}" alt="" fetchpriority="high" style="--focus:${s.focus}"></picture></div>`;
const playIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13l11-6.5z"/></svg>';

const first = scenes[0];
const index = `${head(site.name, site.description, '/')}
<body>
${world(first)}
${top}
<main>
  <h1 id="title">${esc(first.title)}</h1>
  <p class="line" id="line" aria-live="polite">${esc(first.line)}</p>
  <div class="go"><a class="play" href="${first.href}">${playIcon}Play</a><span class="free">Free, nothing to install</span></div>
</main>
<ul class="places" aria-label="Where to drive">
  ${scenes.map((s, i) => `<li><button type="button" aria-pressed="${i === 0}" style="--focus:${s.focus}"><img src="${s.thumb}" alt="" width="480" height="270"><span>${esc(s.name)}</span></button></li>`).join('\n  ')}
</ul>
<script type="application/json" id="scenes">${JSON.stringify(scenes.map(({ name, thumb, ...s }) => s)).replace(/</g, '\\u003c')}</script>
<script src="${jsUrl}" defer></script>
</body>
</html>
`;
writeFileSync(join(dist, 'index.html'), index);

const notFound = `${head(`Page not found | ${site.name}`, 'This page does not exist.', '/404', { index: false })}
<body class="lost">
${world(scenes.find((s) => s.start?.map === 'mud') ?? first)}
${top}
<main>
  <h1>Page not found</h1>
  <p class="line">There is nothing at this address. The games are on the front page.</p>
  <div class="go"><a class="play" href="/">Go to the games</a></div>
</main>
</body>
</html>
`;
writeFileSync(join(dist, '404.html'), notFound);

// 4. Sitemap and robots.
const urls = ['/', ...live.map((g) => `/${g.slug}/`)];
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`\nBuilt dist/ with ${live.length} game(s): ${live.map((g) => g.slug).join(', ')}`);
