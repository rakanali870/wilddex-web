import type { Animal } from './types';

/** Everything saved for one player. Dates are local calendar days: "2026-12-26". */
export interface Progress {
  version: 1;
  xp: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  lastAnimalId: string | null;
  collected: string[]; // animal ids, in the order collected
  days: string[];
  correct: number;
  answered: number;
  checkpointsPassed: number;
  missed: string[]; // questions to practice, as "animal-id:question-number"
  sightings: Sighting[];
  practiced: number; // practice questions answered
}

export interface Sighting {
  id: string;
  animalId: string;
  day: string;
  note: string;
}

export const XP_PER_CORRECT = 10;
export const XP_LESSON = 20;
export const XP_STREAK_BONUS = 10;
export const XP_CHECKPOINT = 50;
export const XP_PER_LEVEL = 100;
export const CHECKPOINT_EVERY = 5;
export const CHECKPOINT_PASS = 4;

export const newProgress = (): Progress => ({
  version: 1, xp: 0, streak: 0, bestStreak: 0, lastDay: null, lastAnimalId: null,
  collected: [], days: [], correct: 0, answered: 0, checkpointsPassed: 0,
  missed: [], sightings: [], practiced: 0,
});

export function dayKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Whole days from a to b. Uses UTC so daylight saving changes cannot shift it. */
export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86_400_000);
}

/** The streak to show today: it survives until a full day is missed. */
export function liveStreak(p: Progress, today: string): number {
  if (!p.lastDay) return 0;
  return daysBetween(p.lastDay, today) <= 1 ? p.streak : 0;
}

/** True when the device's date is earlier than the last lesson: a wrong clock, or travel west past midnight. */
export const isClockBehind = (p: Progress, today: string) => p.lastDay !== null && daysBetween(p.lastDay, today) < 0;
/** Also true when the clock is behind, because no lesson can be recorded until the date catches up. */
export const isDoneToday = (p: Progress, today: string) => p.lastDay === today || isClockBehind(p, today);
export const level = (p: Progress) => Math.floor(p.xp / XP_PER_LEVEL) + 1;

/** Today's animal: the one just finished, else the next uncollected, else a repeat to review. */
export function todaysAnimal(p: Progress, animals: Animal[], today: string): Animal {
  if (isDoneToday(p, today)) {
    const done = animals.find((a) => a.id === p.lastAnimalId);
    if (done) return done;
  }
  return animals.find((a) => !p.collected.includes(a.id)) ?? animals[p.days.length % animals.length];
}

/** Records the daily lesson. A second call on the same day changes nothing. */
export function completeLesson(
  p: Progress, animalId: string, correct: number, asked: number, today: string,
): { progress: Progress; gained: number } {
  // A clock moved backwards must not earn a second reward either.
  if (isDoneToday(p, today)) return { progress: p, gained: 0 };
  const streak = liveStreak(p, today) + 1;
  const gained = correct * XP_PER_CORRECT + XP_LESSON + (streak >= 2 ? XP_STREAK_BONUS : 0);
  return {
    gained,
    progress: {
      ...p,
      xp: p.xp + gained,
      streak,
      bestStreak: Math.max(p.bestStreak, streak),
      lastDay: today,
      lastAnimalId: animalId,
      collected: p.collected.includes(animalId) ? p.collected : [...p.collected, animalId],
      days: [...p.days, today],
      correct: p.correct + correct,
      answered: p.answered + asked,
    },
  };
}

/** The five animals the next checkpoint covers, or null when none is due. */
export function checkpointDue(p: Progress): string[] | null {
  const start = p.checkpointsPassed * CHECKPOINT_EVERY;
  const ids = p.collected.slice(start, start + CHECKPOINT_EVERY);
  return ids.length === CHECKPOINT_EVERY ? ids : null;
}

export function passCheckpoint(p: Progress): Progress {
  return checkpointDue(p)
    ? { ...p, xp: p.xp + XP_CHECKPOINT, checkpointsPassed: p.checkpointsPassed + 1 }
    : p;
}
