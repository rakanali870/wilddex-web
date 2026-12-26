import type { Animal, Lesson, Question } from '../../lib/types';

// A short way to write an animal, so content files stay readable.
type L = [title: string, body: string, question?: string, answer?: string, big?: string];
type Q = [prompt: string, correct: string, w1: string, w2: string, w3: string, explanation: string];
type Draft = Omit<Animal, 'lessons' | 'quiz' | 'sources'> & { lessons: [L, L, L]; quiz: [Q, Q, Q]; sources?: string[] };

const lesson = ([title, body, question, answer, big]: L): Lesson =>
  question && answer ? { title, body, reveal: { question, answer, big } } : { title, body };
const ask = ([prompt, correct, a, b, c, explanation]: Q): Question => ({ prompt, correct, wrong: [a, b, c], explanation });

export const make = (d: Draft): Animal => ({
  ...d,
  lessons: d.lessons.map(lesson) as Animal['lessons'],
  quiz: d.quiz.map(ask) as Animal['quiz'],
  sources: d.sources ?? [],
});
