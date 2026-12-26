// Runs when Claude or the builder tries to finish. Blocks finishing while tests, types or the build fail.
// Skips instantly if this exact code already passed, so ordinary conversation costs nothing.
// By hand: node .claude/hooks/verify.mjs --now
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_TRIES = 3; // then stop and tell Rakan, instead of using up tokens forever
const root = join(import.meta.dirname, '../..');
const cache = join(root, '.claude/cache');
const stateFile = join(cache, 'verify.json');
const byHand = process.argv.includes('--now');
const say = (o) => console.log(JSON.stringify(o));

const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z', 'src', 'public', 'scripts', 'index.html', 'package.json', 'package-lock.json', 'tsconfig.json', 'vite.config.ts'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean).sort();
const hash = createHash('sha256');
for (const f of files) if (existsSync(join(root, f))) hash.update(f).update(readFileSync(join(root, f)));
const code = hash.digest('hex');

let state = { passed: '', tries: 0 };
try { state = { ...state, ...JSON.parse(readFileSync(stateFile, 'utf8')) }; } catch { /* first run */ }
const save = (s) => { mkdirSync(cache, { recursive: true }); writeFileSync(stateFile, JSON.stringify(s)); };
if (state.passed === code && !byHand) process.exit(0);

const run = (name, ...args) => new Promise((done) => {
  const p = spawn(process.execPath, [join(root, 'node_modules', args[0]), ...args.slice(1)], { cwd: root, env: { ...process.env, NO_COLOR: '1' } });
  let out = '';
  p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; });
  p.on('close', (status) => done({ name, ok: status === 0, out }));
});
const results = await Promise.all([run('Tests', 'vitest/vitest.mjs', 'run'), run('Types', 'typescript/bin/tsc', '--noEmit'), run('Build', 'vite/bin/vite.js', 'build')]);
const failed = results.filter((r) => !r.ok);

if (!failed.length) {
  save({ passed: code, tries: 0 });
  if (byHand) console.log('Tests, types and build all pass.');
  process.exit(0);
}
const report = failed.map((r) => `${r.name} failed:\n${r.out.trim().split('\n').filter((l) => l.trim()).slice(-25).join('\n')}`).join('\n\n').slice(0, 4000);
if (byHand) { console.log(report); process.exit(1); }

if (state.tries + 1 >= MAX_TRIES) {
  save({ ...state, tries: 0 });
  say({ systemMessage: `Checks still fail after ${MAX_TRIES} tries, so Claude was allowed to stop. This work is NOT finished.\n${report}` });
} else {
  save({ ...state, tries: state.tries + 1 });
  say({ decision: 'block', reason: `${report}\n\nFix the cause, not the test. If you can't, tell Rakan plainly what still fails.` });
}
