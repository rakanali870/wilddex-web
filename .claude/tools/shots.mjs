// Phone-size screenshots of the built app, using the Edge browser already on this computer.
// node .claude/tools/shots.mjs today mission-squirrel-buried-food --season=fall --dark --width=320
// Screens: today, collection, log, progress, practice, animal-axolotl, mission-<id>. Images go to .claude/cache/shots.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
const out = join(root, '.claude/cache/shots');
const args = process.argv.slice(2);
const option = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const screens = args.filter((a) => !a.startsWith('--'));
const [season, width, dark] = [option('season', 'winter'), option('width', '375'), args.includes('--dark')];
if (![season, width, ...screens].every((a) => /^[a-z0-9-]+$/.test(a))) throw new Error('Use only letters, numbers and dashes.');
const site = 'http://127.0.0.1:5198';
mkdirSync(out, { recursive: true });

// A sample player with two animals, so screens aren't empty. This never touches real progress.
const player = { version: 1, xp: 110, streak: 0, bestStreak: 2, lastDay: null, lastAnimalId: null, collected: ['axolotl', 'kakapo'], days: [], correct: 6, answered: 6, checkpointsPassed: 0, missed: [], sightings: [], practiced: 0 };
const storage = join(out, 'player.json');
writeFileSync(storage, JSON.stringify({ cookies: [], origins: [{ origin: site, localStorage: [{ name: 'wilddex.progress', value: JSON.stringify(player) }] }] }));

const server = spawn(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--port', '5198', '--strictPort', '--host', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
try {
  for (let i = 0; i < 40; i++) { if (await fetch(site).then((r) => r.ok, () => false)) break; await new Promise((r) => setTimeout(r, 250)); }
  for (const s of screens.length ? screens : ['today']) {
    const file = join(out, `${s}-${season}-${dark ? 'dark' : 'light'}-${width}.png`);
    const cmd = `npx -y playwright@1 screenshot --channel=msedge --viewport-size=${width},740 --color-scheme=${dark ? 'dark' : 'light'} --load-storage="${storage}" --wait-for-timeout=600 "${site}/?dev=1&season=${season}#${s}" "${file}"`;
    const r = spawnSync(cmd, { shell: true, encoding: 'utf8', timeout: 60_000 });
    console.log(r.status === 0 ? file : `FAILED ${s}: ${r.stderr.trim().slice(0, 400)}`);
    if (r.status !== 0) process.exitCode = 1;
  }
} finally { server.kill(); }
