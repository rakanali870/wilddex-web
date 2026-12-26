// Runs after every edit. If a TypeScript file changed, checks types and shows Claude any errors.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
let file = '';
try { file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path ?? ''; } catch { /* no input */ }
if (!/\.tsx?$/.test(file)) process.exit(0);

const r = spawnSync(process.execPath, [join(root, 'node_modules/typescript/bin/tsc'), '--noEmit'], { cwd: root, encoding: 'utf8' });
if (r.status === 0) process.exit(0);
console.error('Type check failed:\n' + `${r.stdout}${r.stderr}`.trim().split('\n').slice(0, 12).join('\n'));
process.exit(2); // 2 means "show this to Claude"
