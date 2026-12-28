import { describe, expect, it } from 'vitest';
import { safetyTopics } from './safety';

describe('safety content', () => {
  it('has four topics, with bites first', () => expect(safetyTopics.map((t) => t.id)).toEqual(['bite', 'hurt', 'baby', 'strange']));
  it('starts a bite with washing, then a doctor', () => {
    expect(safetyTopics[0].steps[0]).toMatch(/^Wash .*soap and lots of water/);
    expect(safetyTopics[0].steps[1]).toMatch(/doctor/);
  });
  it.each(safetyTopics.map((t) => [t.id, t] as const))('%s has steps and recent official Virginia sources', (_, t) => {
    expect(t.steps.length).toBeGreaterThan(1);
    expect(t.sources.length).toBeGreaterThan(0);
    expect(JSON.stringify(t)).not.toContain('NEEDS REVIEW');
    for (const url of [...t.sources, ...t.contacts].flatMap((x) => x.url ?? [])) expect(url).toMatch(/^https:\/\/(dwr|www\.vdh)\.virginia\.gov\//);
    for (const c of t.contacts) expect(c.phone || c.url).toBeTruthy();
    // Fails on purpose after a year. Open each page again, correct the steps and phone numbers, then update the date.
    const yearAgo = new Date(); yearAgo.setFullYear(yearAgo.getFullYear() - 1);
    for (const s of t.sources) {
      expect(s.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Date.parse(s.checked), `${s.url} was last checked ${s.checked}`).toBeGreaterThan(yearAgo.getTime());
    }
  });
});
