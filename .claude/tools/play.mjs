// Uses the built app in Edge at phone size, and prints the words on the visible screen after each step. No packages needed.
// node .claude/tools/play.mjs --user=new look "tap:Start mission" "double:Next idea" reload key:Tab key:Enter shot:lesson
//
// --user=new        an empty app        --user=returning  a sample player who last played yesterday
// (no --user)       carry on from where the last run stopped
// --width=320 --height=640 --dark --season=fall    change the screen (the default is 375 by 740, light, today's season)
//
// Steps: look | tap:<button text> | tap:css=<selector> | double:<button text> | key:<Tab, Shift+Tab, Enter, Space, Escape>
//        type:<text> | go:<screen> | reload | back | wait:<ms> | shot:<name>
// It has its own browser profile, so it never touches real progress. Everything it writes goes to .claude/cache/play.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
const out = join(root, '.claude/cache/play');
const profile = join(out, 'profile');
const args = process.argv.slice(2);
const option = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const steps = args.filter((a) => !a.startsWith('--'));
const [user, season] = [option('user', ''), option('season', '')];
const [width, height] = [Number(option('width', 375)), Number(option('height', 740))];
if (!['', 'new', 'returning'].includes(user) || !/^[a-z]*$/.test(season) || !(width > 0 && height > 0)) throw new Error('Check the options at the top of play.mjs.');
if (!existsSync(join(root, 'dist/index.html'))) throw new Error('Build the app first: npm run build');
const edge = [process.env['ProgramFiles(x86)'], process.env.ProgramFiles].map((p) => join(p ?? '', 'Microsoft/Edge/Application/msedge.exe')).find(existsSync);
if (!edge) throw new Error('Microsoft Edge was not found.');

const day = (ago) => { const d = new Date(); d.setDate(d.getDate() - ago); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const returning = {
  version: 1, xp: 270, streak: 3, bestStreak: 4, lastDay: day(1), lastAnimalId: 'red-panda', collected: ['axolotl', 'kakapo', 'mantis-shrimp', 'red-panda'],
  days: [day(3), day(2), day(1)], correct: 10, answered: 12, checkpointsPassed: 0, missed: [], sightings: [], practiced: 1,
  missions: { 'squirrel-buried-food': { run: null, result: { spotted: false, choice: '', right: true } } },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (check, what) => { for (let i = 0; i < 60; i++) { const v = await check(); if (v) return v; await sleep(200); } throw new Error(`Gave up waiting for ${what}.`); };
const site = 'http://127.0.0.1:5197';
const start = `${site}/${season ? `?season=${season}&dev=1` : ''}`;
mkdirSync(profile, { recursive: true });
const portFile = join(profile, 'DevToolsActivePort');
rmSync(portFile, { force: true });

const server = spawn(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--port', '5197', '--strictPort', '--host', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
const browser = spawn(edge, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--disable-extensions', '--disable-sync', 'about:blank'], { stdio: 'ignore' });
let socket;
const problems = [];
try {
  await until(() => server.exitCode === null && fetch(site).then((r) => r.ok, () => false), 'the app (is another run still open?)');
  const port = await until(() => existsSync(portFile) && readFileSync(portFile, 'utf8').split('\n')[0], 'Edge');
  const page = await until(async () => (await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json(), () => [])).find((t) => t.type === 'page'), 'a page');
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((yes, no) => { socket.onopen = yes; socket.onerror = no; });
  let id = 0;
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.yes(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') problems.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
  };
  const send = (method, params = {}) => new Promise((yes, no) => { waiting.set(++id, { yes, no }); socket.send(JSON.stringify({ id, method, params })); });
  const run = async (fn, ...values) => {
    const r = await send('Runtime.evaluate', { expression: `(${fn})(...${JSON.stringify(values)})`, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  const ready = () => until(() => run(() => document.readyState === 'complete' && !!document.querySelector('h1')).catch(() => false), 'the screen');
  const open = async (url) => { await send('Page.navigate', { url }); await sleep(150); await ready(); };

  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: args.includes('--dark') ? 'dark' : 'light' }] });
  const last = join(out, 'last.txt'); // the screen the previous run ended on
  await open(user || !existsSync(last) ? start : start + readFileSync(last, 'utf8'));
  if (user) {
    await run((save) => { localStorage.clear(); if (save) localStorage.setItem('wilddex.progress', JSON.stringify(save)); }, user === 'returning' ? returning : null);
    await send('Page.reload'); await sleep(150); await ready();
  }

  // Finds a control by its label the way a person would, scrolls to it, and reports where to press.
  const find = (label) => run((wanted) => {
    const name = (e) => (e.getAttribute('aria-label') ?? e.innerText ?? '').replace(/\s+/g, ' ').trim();
    const all = [...document.querySelectorAll('button, a, input, select, textarea, summary')].filter((e) => e.getClientRects().length);
    const e = wanted.startsWith('css=') ? document.querySelector(wanted.slice(4)) : all.find((x) => name(x) === wanted) ?? all.find((x) => name(x).startsWith(wanted));
    if (!e) return { error: `No control called "${wanted}". Controls here: ${all.map(name).filter(Boolean).join(' | ')}` };
    const before = e.getBoundingClientRect();
    if (before.top < 0 || before.bottom > innerHeight) e.scrollIntoView({ block: 'center', behavior: 'instant' });
    const r = e.getBoundingClientRect();
    const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
    const top = document.elementFromPoint(x, y);
    return { x, y, note: [before.top < 0 || before.bottom > innerHeight ? 'had to scroll to it' : '', top && (e.contains(top) || top.contains(e)) ? '' : 'something covers it', r.height < 44 ? `only ${Math.round(r.height)} px tall` : ''].filter(Boolean).join(', ') };
  }, label);
  const press = async ({ x, y }) => { for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
  const keys = { Tab: 9, Enter: 13, Escape: 27, Space: 32 };

  let shown = '';
  const look = async (always) => {
    const s = await run(() => {
      const f = document.activeElement;
      // Only the words on the visible part of the screen. Text meant just for screen readers is 1 px wide, so it is left out.
      const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const lines = [];
      for (let n = words.nextNode(); n; n = words.nextNode()) {
        if (!n.data.trim()) continue;
        const range = document.createRange(); range.selectNodeContents(n);
        const b = range.getBoundingClientRect(), box = n.parentElement.getBoundingClientRect();
        const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
        if (box.width > 2 && b.width && x > 0 && x < innerWidth && y > 0 && y < innerHeight) lines.push(n.data.replace(/\s+/g, ' ').trim());
      }
      return {
        text: lines.join('\n'), place: location.hash || '#today', scroll: Math.round(scrollY), page: document.documentElement.scrollHeight, wide: document.documentElement.scrollWidth - innerWidth,
        focus: f === document.body ? 'nothing' : `${f.tagName.toLowerCase()} "${(f.getAttribute('aria-label') ?? f.innerText ?? '').replace(/\s+/g, ' ').trim().slice(0, 50)}"`,
      };
    });
    console.log(`   ${s.place}, scrolled ${s.scroll} of ${Math.max(0, s.page - height)} px, focus on ${s.focus}${s.wide > 0 ? `, SCROLLS SIDEWAYS by ${s.wide} px` : ''}`);
    if (always || s.text !== shown) console.log(s.text.split('\n').map((l) => `   | ${l}`).join('\n')); else console.log('   (same text as before)');
    shown = s.text;
  };

  for (const step of steps.length ? steps : ['look']) {
    const [action, value] = [step.split(':')[0], step.slice(step.indexOf(':') + 1)];
    console.log(`\n> ${step}`);
    if (action === 'tap' || action === 'double') {
      const spot = await find(value);
      if (spot.error) { console.log(`   ${spot.error}`); process.exitCode = 1; break; }
      if (spot.note) console.log(`   Note: ${spot.note}`);
      await press(spot);
      if (action === 'double') { await sleep(90); await press(spot); }
    } else if (action === 'key') {
      const key = value.replace('Shift+', '');
      if (!keys[key]) throw new Error(`Unknown key: ${value}`);
      const k = { key: key === 'Space' ? ' ' : key, code: key, windowsVirtualKeyCode: keys[key], modifiers: value.startsWith('Shift+') ? 8 : 0 };
      const text = { Enter: '\r', Space: ' ' }[key];
      await send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', ...k, ...(text && { text }) });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', ...k });
    } else if (action === 'type') await send('Input.insertText', { text: value });
    else if (action === 'go') await run((h) => { location.hash = h; }, value.replace('#', ''));
    else if (action === 'reload') { await send('Page.reload'); await sleep(150); await ready(); }
    else if (action === 'back') await run(() => history.back());
    else if (action === 'wait') await sleep(Math.min(Number(value) || 0, 5000));
    else if (action === 'shot') {
      if (!/^[\w-]+$/.test(value)) throw new Error('Use letters, numbers and dashes in picture names.');
      const file = join(out, `${value}.png`);
      writeFileSync(file, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));
      console.log(`   ${file}`);
      continue;
    } else if (action !== 'look') throw new Error(`Unknown step: ${step}`);
    await sleep(700); // longer than the app's double-tap guard, so the next tap counts as a new one
    await look(action === 'look');
  }
  writeFileSync(last, await run(() => location.hash));
  console.log(`\nPage errors: ${problems.length ? problems.join('\n') : 'none'}`);
  await Promise.race([send('Browser.close').catch(() => {}), sleep(3000)]);
  for (let i = 0; i < 20 && browser.exitCode === null; i++) await sleep(100); // lets Edge save the app's progress
} finally { socket?.close(); if (browser.exitCode === null) browser.kill(); server.kill(); }
