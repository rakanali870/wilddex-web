import { describe, expect, it } from 'vitest';
import { summaryIdeas } from '../../lib/ideas';
import { parseRoute } from '../../lib/router';
import { animals } from '../animals';
import { summarySets } from './index';
import { topicName, type Summary, type Topic } from './types';

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const topics = Object.keys(topicName) as Topic[];
const entries = summarySets.flatMap((set) => Object.entries(set));

function between(n: number, low: number, high: number, what: string) {
  expect(n, what).toBeGreaterThanOrEqual(low);
  expect(n, what).toBeLessThanOrEqual(high);
}

/** Every rule a summary must follow. */
function check(s: Summary) {
  between(s.cards.length + 1, 6, 8, 'cards, counting the recap');
  between(s.recap.length, 3, 5, 'recap points');
  for (const point of s.recap) between(words(point), 1, 14, `words in "${point}"`);

  // One card per topic, in order.
  const order = s.cards.map((c) => topics.indexOf(c.topic));
  expect(order, 'topic order').toEqual([...new Set(order)].sort((a, b) => a - b));

  const ideas = summaryIdeas(s);
  s.cards.forEach((c, i) => {
    between(words(c.title), 1, 8, `words in the title "${c.title}"`);
    between(words(c.text), 1, 85, `words on "${c.title}"`);
    const lead = ideas[i].lead!;
    between(words(lead), 4, 25, `words in the main point "${lead}"`);
    expect(lead, 'the main point was cut off at an initial').not.toMatch(/(^|[\s.(])[A-Z]\.$/);
  });
  between(words([...s.cards.map((c) => c.text), ...s.recap].join(' ')), 350, 600, 'words in the whole deck');
  expect([...s.cards.flatMap((c) => [c.title, c.text]), ...s.recap].join(' ')).not.toContain('!');

  expect(s.sources.length, 'sources').toBeGreaterThanOrEqual(2);
  for (const source of s.sources) {
    expect(source.title.trim(), 'source title').not.toBe('');
    expect(source.url).toMatch(/^https:\/\//);
    expect(new URL(source.url).protocol).toBe('https:');
    expect(source.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const date = new Date(`${source.checked}T00:00:00Z`);
    expect(Number.isNaN(date.getTime()) ? 'not a real date' : date.toISOString().slice(0, 10)).toBe(source.checked);
  }
  expect(['checked', 'NEEDS REVIEW']).toContain(s.review);
}

// Obviously fake, so it can never be mistaken for content.
const fake = (): Summary => ({
  cards: topics.map((topic, i) => ({
    topic, title: `Pretend card ${i + 1}`, text: `This pretend animal is not real. ${'Filler words go here. '.repeat(12).trim()}`,
  })),
  recap: ['First pretend point.', 'Second pretend point.', 'Third pretend point.'],
  sources: [{ title: 'Pretend one', url: 'https://example.com/1', checked: '2026-12-27' }, { title: 'Pretend two', url: 'https://example.com/2', checked: '2026-12-28' }],
  review: 'NEEDS REVIEW',
});

describe('animal summaries', () => {
  it('uses only known animal ids, each once', () => {
    const ids = entries.map(([id]) => id);
    expect(ids.filter((id) => !animals.some((a) => a.id === id)), 'unknown ids').toEqual([]);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i), 'ids in two files').toEqual([]);
  });
  // Turn this on, by removing ".skip", once all the summaries are written.
  it.skip('has a summary for every animal', () => {
    const ids = entries.map(([id]) => id);
    expect(animals.map((a) => a.id).filter((id) => !ids.includes(id)), 'animals without a summary').toEqual([]);
  });
  it.each(entries)('%s follows the summary rules', (_, s) => check(s));

  it('checks the rules themselves', () => {
    check(fake());
    const broken: [string, (s: Summary) => void][] = [
      ['too few cards', (s) => { s.cards.splice(-3); }],
      ['repeated topic', (s) => { s.cards[1].topic = 'body'; }],
      ['cut-off main point', (s) => { s.cards[0].text = `It was named by E. Pretend long ago. ${s.cards[0].text}`; }],
      ['exclamation mark', (s) => { s.recap[0] = 'Wow!'; }],
      ['impossible date', (s) => { s.sources[0].checked = '2026-02-30'; }],
      ['http link', (s) => { s.sources[0].url = 'http://example.com'; }],
    ];
    for (const [name, spoil] of broken) {
      const s = fake();
      spoil(s);
      expect(() => check(s), name).toThrow();
    }
  });
  it('keeps every word and ends on the recap', () => {
    const s = fake();
    const ideas = summaryIdeas(s);
    expect(ideas).toHaveLength(s.cards.length + 1);
    s.cards.forEach((c, i) => {
      expect(ideas[i]).toMatchObject({ label: topicName[c.topic], title: c.title });
      expect([ideas[i].lead, ideas[i].body].filter(Boolean).join(' ')).toBe(c.text);
    });
    expect(ideas.at(-1)).toEqual({ label: 'Recap', title: 'What to remember', points: s.recap, sources: s.sources });
  });
  it('has its own address', () => {
    expect(parseRoute('#read-red-panda')).toEqual({ screen: 'read', id: 'red-panda' });
  });
});
