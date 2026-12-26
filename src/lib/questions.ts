import type { Animal, Question } from './types';
import type { Progress } from './progress';

/** One question ready to show, with its answers already shuffled. */
export interface Asked {
  key: string; // "animal-id:question-number"
  animal: Animal;
  question: Question;
  options: string[];
}
type Random = () => number;

export function shuffle<T>(items: readonly T[], random: Random = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function ask(animal: Animal, index: number, random?: Random): Asked {
  const question = animal.quiz[index];
  return { key: `${animal.id}:${index}`, animal, question, options: shuffle([question.correct, ...question.wrong], random) };
}

export const lessonQuiz = (animal: Animal): Asked[] => animal.quiz.map((_, i) => ask(animal, i));

/** One random question about each animal in the checkpoint. */
export const checkpointQuiz = (group: Animal[]): Asked[] =>
  shuffle(group).map((a) => ask(a, Math.floor(Math.random() * a.quiz.length)));

/** Questions missed before come first, then a random mix from collected animals. */
export function practiceQuiz(p: Progress, animals: Animal[], size = 5): Asked[] {
  const all = animals.filter((a) => p.collected.includes(a.id)).flatMap((a) => a.quiz.map((_, i) => ({ a, i, key: `${a.id}:${i}` })));
  const missed = shuffle(all.filter((q) => p.missed.includes(q.key)));
  const rest = shuffle(all.filter((q) => !p.missed.includes(q.key)));
  return shuffle([...missed, ...rest].slice(0, size)).map((q) => ask(q.a, q.i));
}

/** A wrong answer joins the practice list. A right one leaves it. */
export function noteAnswers(p: Progress, results: { key: string; right: boolean }[]): Progress {
  const missed = new Set(p.missed);
  for (const r of results) r.right ? missed.delete(r.key) : missed.add(r.key);
  return { ...p, missed: [...missed] };
}
