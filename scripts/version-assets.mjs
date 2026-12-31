// Gives one release of a game its own asset folder: <game>/assets/ becomes <game>/assets-<hash of everything in it>/.
//   node scripts/version-assets.mjs dist/<slug>
// Why: the files under assets/ are served as unchanging for a year (vercel.json), but a game's models, sounds and pictures keep their names when they change.
// A returning player would get the new code with the old models. A new folder name is a new address, so nothing old is used.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

export function versionAssets(game) {
  const from = join(game, 'assets'); if (!existsSync(from)) throw new Error(`${from}: no assets folder (already versioned?)`);
  const all = readdirSync(from, { recursive: true }).map((f) => join(from, String(f))).filter((f) => statSync(f).isFile()).sort();
  const h = createHash('sha256'); for (const f of all) h.update(relative(from, f)).update('\0').update(readFileSync(f));
  const name = `assets-${h.digest('hex').slice(0, 8)}`; let changed = 0;
  // every address the game asks for starts with "assets/" (code, styles, page), after a quote, a slash or a ${...}
  for (const f of [...all.filter((x) => /\.(js|css)$/.test(x)), join(game, 'index.html')]) {
    const was = readFileSync(f, 'utf8'); const now = was.replace(/(["'`/}(])assets\//g, `$1${name}/`); if (now !== was) { writeFileSync(f, now); changed++; }
    const left = now.match(/.{0,30}\bassets(?:\\?\/|["'`]).{0,30}/g); if (left) throw new Error(`${f}: an address I do not know: ${left.slice(0, 3).join(' | ')}`);
  }
  renameSync(from, join(game, name)); return { name, changed, files: all.length };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(versionAssets(process.argv[2]));
