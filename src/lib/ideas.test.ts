import { describe, expect, it } from 'vitest';
import { animals } from '../data/animals';
import { animalIdeas, withLead } from './ideas';

describe('idea cards', () => {
  it('pulls out the first sentence', () => {
    expect(withLead('This is the main point. Two. Three.')).toEqual({ lead: 'This is the main point.', body: 'Two. Three.' });
    expect(withLead('Lose a leg? It grows back. More.')).toEqual({ lead: 'Lose a leg? It grows back.', body: 'More.' });
    expect(withLead('Only one.')).toEqual({ lead: 'Only one.' });
  });
  it.each(animals.map((a) => [a.id, a] as const))('%s keeps every word of its lessons', (_, a) => {
    const ideas = animalIdeas(a, 'Status');
    for (const l of a.lessons) {
      const card = ideas.find((i) => i.title === l.title)!;
      expect([card.lead, card.body].filter(Boolean).join(' ')).toBe(l.body);
      if (l.reveal) expect(ideas.map((i) => i.answer?.text)).toContain(l.reveal.answer);
    }
  });
  it('keeps leads short enough to scan', () => {
    for (const a of animals) for (const i of animalIdeas(a, '')) if (i.lead) expect(i.lead.split(' ').length, `${a.id}: ${i.lead}`).toBeLessThanOrEqual(32);
  });
});
