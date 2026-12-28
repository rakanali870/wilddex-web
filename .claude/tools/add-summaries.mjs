// Puts reviewed drafts into the app. It rewrites src/data/summaries/ from the drafts, so edit a draft, never those files.
// node .claude/tools/add-summaries.mjs okapi red-panda      (animals already in the app are kept and refreshed)
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
const read = (...path) => readFileSync(join(root, ...path), 'utf8');
const PAGES_SAVED = '2026-12-28'; // the day the pages in .claude/cache/sources were opened. Shown in the app
const sites = {
  'en.wikipedia.org': 'Wikipedia', 'animaldiversity.org': 'Animal Diversity Web, University of Michigan', 'www.nature.com': 'Nature Communications', 'pmc.ncbi.nlm.nih.gov': 'Nature Communications (PMC copy)',
  'www.fisheries.noaa.gov': 'NOAA Fisheries', 'nationalzoo.si.edu': 'Smithsonian’s National Zoo', 'www.nationalgeographic.com': 'National Geographic',
  'australian.museum': 'Australian Museum', 'birdlife.org.au': 'BirdLife Australia', 'www.doc.govt.nz': 'New Zealand Department of Conservation',
  'www.nhm.ac.uk': 'Natural History Museum, London', 'journals.plos.org': 'PLOS ONE', 'snowleopard.org': 'Snow Leopard Trust',
};
const text = (s) => `'${s.replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”')}'`;

const groups = ['firstSeven', 'mammals', 'birds', 'reptilesAmphibians', 'fish', 'invertebrates'];
const asked = process.argv.slice(2);
const wanted = new Set(asked);
for (const g of groups) for (const m of read('src/data/summaries', `${g}.ts`).matchAll(/^ {2}'?([a-z-]+)'?: \{$/gm)) wanted.add(m[1]);

const check = spawnSync(process.execPath, [join(import.meta.dirname, 'check-summaries.mjs'), ...wanted], { encoding: 'utf8' });
if (check.status !== 0) { console.error(`${check.stdout}${check.stderr}`); process.exit(1); }

function entry(id, name) {
  const d = JSON.parse(read('.claude/summaries/drafts', `${id}.json`));
  const urls = [...read('.claude/cache/sources/trimmed', `${id}.md`).matchAll(/^## SOURCE \d+: (\S+)/gm)].map((m) => m[1]);
  // Only pages that a card quotes are listed as sources.
  const used = [...new Set(d.cards.flatMap((c) => c.evidence.map((e) => e.source)))].sort().map((n) => urls[n - 1]);
  const sources = used.map((url) => {
    const { hostname, pathname } = new URL(url);
    if (!sites[hostname]) throw new Error(`Add a name for ${hostname} in add-summaries.mjs.`);
    const page = /wikipedia|animaldiversity/.test(hostname) ? decodeURIComponent(pathname.split('/').filter(Boolean).at(-1)).replace(/_/g, ' ') : name;
    return `      { title: ${text(`${sites[hostname]}: ${page}`)}, url: '${url}', checked: '${PAGES_SAVED}' },`;
  });
  const cards = d.cards.map((c) => `      { topic: '${c.topic}', title: ${text(c.title)}, text: ${text(c.text)} },`);
  return `  ${id.includes('-') ? `'${id}'` : id}: {\n    cards: [\n${cards.join('\n')}\n    ],\n    recap: [${d.recap.map(text).join(', ')}],\n    sources: [\n${sources.join('\n')}\n    ],\n    review: 'checked',\n  },\n`;
}

const files = groups.map((g) => {
  const animals = [...read('src/data/species', `${g}.ts`).matchAll(/\bid: '([^']+)', name: '([^']+)'/g)].filter((m) => wanted.delete(m[1]));
  const body = animals.map((m) => entry(m[1], m[2])).join('');
  return [g, `import type { Summary } from './types';\n\nexport const ${g}: Record<string, Summary> = {${body && `\n${body}`}};\n`, animals.length];
});
if (wanted.size) throw new Error(`Unknown animals: ${[...wanted].join(', ')}`);
for (const [g, code] of files) writeFileSync(join(root, 'src/data/summaries', `${g}.ts`), code);
console.log(`${files.reduce((n, f) => n + f[2], 0)} summaries in the app.`);
