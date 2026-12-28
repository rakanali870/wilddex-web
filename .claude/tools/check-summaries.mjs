// Checks summary drafts against the card rules, and that every quote is really on a saved page.
// node .claude/tools/check-summaries.mjs okapi red-panda      (no ids checks every draft)
// The app's own test, src/data/summaries/summaries.test.ts, checks the same length limits after a draft is added.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
const drafts = join(root, '.claude/summaries/drafts');
const pages = join(root, '.claude/cache/sources');
const topics = ['body', 'food', 'behavior', 'family', 'home', 'threats', 'people'];
const british = /\b\w*(?:colour|favour|neighbour|armour|behaviour|metre|grey|polaris|fertilis|recognis|organis(?!m)|specialise|centre|mould|defence)\w*/gi;

const words = (s) => s.trim().split(/\s+/).length;
// Quote marks, dashes and line breaks differ between pages, so they don't count as a difference.
const flat = (s) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').toLowerCase();
// The app shows the first sentence larger. A very short one takes the next along. Same rule as src/lib/ideas.ts.
function lead(text) {
  const sentences = text.split(/(?<=[.!?]”?)\s+/);
  const short = sentences[0].endsWith('?') || sentences[0].split(' ').length < 5;
  return sentences.slice(0, short ? 2 : 1).join(' ');
}

function check(id) {
  const problems = [];
  const trimmedFile = join(pages, 'trimmed', `${id}.md`);
  if (!existsSync(trimmedFile)) return { problems: ['no saved pages'], note: '' };
  const trimmed = readFileSync(trimmedFile, 'utf8').split(/^## SOURCE \d+: /m).slice(1).map(flat);
  const full = readdirSync(join(pages, 'full')).filter((f) => f.startsWith(`${id}.`)).map((f) => flat(readFileSync(join(pages, 'full', f), 'utf8')));
  let d;
  try { d = JSON.parse(readFileSync(join(drafts, `${id}.json`), 'utf8')); } catch (e) { return { problems: [e.message], note: '' }; }
  if (!Array.isArray(d.cards) || !Array.isArray(d.recap)) return { problems: ['needs cards and recap'], note: '' };

  if (d.cards.length < 5 || d.cards.length > 7) problems.push(`${d.cards.length} cards, want 5 to 7`);
  const order = d.cards.map((c) => topics.indexOf(c.topic));
  if (order.some((n, i) => n < 0 || (i && n <= order[i - 1]))) problems.push('topics are unknown, repeated or out of order');

  for (const c of d.cards) {
    const bad = (what) => problems.push(`"${c.title}": ${what}`);
    if (words(c.title) > 8) bad('title over 8 words');
    if (words(c.text) > 85) bad(`${words(c.text)} words, max 85`);
    const first = lead(c.text);
    if (words(first) < 4 || words(first) > 25) bad(`first sentence has ${words(first)} words, want 4 to 25`);
    if (/\b[A-Z]\.$/.test(first)) bad('first sentence ends at an initial');
    if (!c.evidence?.length) bad('no evidence');
    for (const { source, quote } of c.evidence ?? []) {
      if (!trimmed[source - 1]) bad(`there is no source ${source}`);
      else if (!trimmed[source - 1].includes(flat(quote)) && !full.some((p) => p.includes(flat(quote)))) bad(`quote not on the page: ${quote.slice(0, 80)}`);
    }
  }
  if (new Set(d.cards.flatMap((c) => (c.evidence ?? []).map((e) => e.source))).size < 2) problems.push('quote at least 2 sources');
  if (d.recap.length < 3 || d.recap.length > 5 || d.recap.some((r) => words(r) > 14)) problems.push('recap needs 3 to 5 points of 14 words or fewer');

  const all = [...d.cards.flatMap((c) => [c.title, c.text]), ...d.recap].join(' ');
  if (all.includes('!')) problems.push('has an exclamation mark');
  if (all.includes('—')) problems.push('has a long dash');
  const spelling = all.match(british);
  if (spelling) problems.push(`British spelling: ${spelling.join(', ')}`);
  const total = words([...d.cards.map((c) => c.text), ...d.recap].join(' '));
  if (total < 350 || total > 600) problems.push(`${total} words, want 350 to 600`);
  return { problems, note: `${d.cards.length} cards, ${total} words` };
}

const ids = process.argv.slice(2);
if (ids.some((id) => !/^[a-z-]+$/.test(id))) throw new Error('Use animal ids, such as red-panda.');
let failed = 0;
for (const id of ids.length ? ids : readdirSync(drafts).map((f) => f.replace(/\.json$/, ''))) {
  const { problems, note } = check(id);
  failed += problems.length;
  console.log(`${id}: ${problems.length ? 'PROBLEMS' : 'passes'}${note && ` (${note})`}${problems.map((p) => `\n  - ${p}`).join('')}`);
}
if (failed) process.exitCode = 1;
