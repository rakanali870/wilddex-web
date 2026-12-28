import { describe, expect, it } from 'vitest';
import { missions } from '.';

describe('mission content', () => {
  it('has unique ids', () => expect(new Set(missions.map((m) => m.id)).size).toBe(missions.length));
  it('gives every mission a different animal', () => expect(new Set(missions.map((m) => m.animal)).size).toBe(missions.length));
  it.each(missions.map((m) => [m.id, m] as const))('%s is complete', (id, m) => {
    expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
    for (const p of [m.photo, ...(m.lookForPhoto ? [m.lookForPhoto] : [])]) {
      for (const text of [p.src, p.alt, p.credit, p.license]) expect(text).toBeTruthy();
      expect(p.page).toMatch(/^https:\/\//);
    }
    // About two minutes of reading at 150 to 200 words a minute, counting the find step.
    const words = [...m.ideas.map((i) => i.text), ...m.lookFor, m.where, m.when, ...m.watch, ...m.tooClose].join(' ').split(' ').length;
    expect(words).toBeGreaterThan(150);
    expect(words).toBeLessThan(400);
    for (const i of m.ideas) expect(i.text.split(' ').length).toBeLessThanOrEqual(50);
    for (const text of [m.asks, m.where, m.when, m.question.explanation]) expect(text).toBeTruthy();
    expect(m.lookFor.length).toBeGreaterThan(0);
    expect(m.watch.length).toBeGreaterThan(0);
    expect(m.tooClose.length).toBeGreaterThan(0);
    expect(m.tips.length).toBeGreaterThan(0);
    expect(new Set([m.question.correct, ...m.question.wrong]).size).toBe(4);
    for (const s of m.sources) { expect(s.url).toMatch(/^https:\/\//); expect(s.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/); }
    if (m.review === 'checked') expect(m.sources.length).toBeGreaterThan(0);
  });
});
