import { topicName, type Source, type Summary } from '../data/summaries/types';
import type { Animal } from './types';

/** One small card holding a single idea. Lessons are a stack of these. */
export interface Idea {
  label: string;
  title: string;
  lead?: string; // the main point, shown larger
  body?: string;
  answer?: { text: string; big?: string }; // hidden until the reader has had a guess
  facts?: [name: string, value: string][];
  points?: string[];
  sources?: Source[];
}

/** Splits off the main point, so it can be read at a glance. A very short opener ("Lose a leg?") takes the next sentence along. */
export function withLead(text: string): { lead: string; body?: string } {
  const sentences = text.split(/(?<=[.!?]”?)\s+/);
  const short = sentences[0].endsWith('?') || sentences[0].split(' ').length < 5;
  const n = short ? 2 : 1;
  const body = sentences.slice(n).join(' ');
  return { lead: sentences.slice(0, n).join(' '), ...(body && { body }) };
}

const labels = ['Overview', 'Adaptation', 'In the wild'];

/** Turns an animal's three lessons into short cards. Nothing is added or left out. */
export function animalIdeas(a: Animal, status: string): Idea[] {
  return [
    ...a.lessons.flatMap((l, i): Idea[] => [
      { label: labels[i], title: l.title, ...withLead(l.body) },
      ...(l.reveal ? [{ label: 'Take a guess', title: l.reveal.question.replace(/^Guess: (.)/, (_, c: string) => c.toUpperCase()), answer: { text: l.reveal.answer, big: l.reveal.big } }] : []),
    ]),
    { label: 'At a glance', title: a.name, facts: [['Habitat', a.habitat], ['Range', a.range], ['Size', a.size], ['Status', status]] },
  ];
}

/** Turns an animal's summary into cards, ending on the recap. */
export function summaryIdeas(s: Summary): Idea[] {
  return [
    ...s.cards.map((c): Idea => ({ label: topicName[c.topic], title: c.title, ...withLead(c.text) })),
    { label: 'Recap', title: 'What to remember', points: s.recap, sources: s.sources },
  ];
}
