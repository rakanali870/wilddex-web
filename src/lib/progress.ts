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
  missions: Record<string, MissionRecord>; // the key is the mission id
}

export const missionSteps = ['learn', 'find', 'tips', 'answer'] as const;
export interface MissionRun { step: (typeof missionSteps)[number]; seen: boolean }
export interface MissionResult { spotted: boolean; choice: string; right: boolean }
/** Kept apart so replaying a mission can't erase its finished card. */
export interface MissionRecord {
  run: MissionRun | null; // where the player is now
  result: MissionResult | null; // the finished card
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
  missed: [], sightings: [], practiced: 0, missions: {},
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

/** True when a lesson on this animal would be today's lesson: the first of the day, on the suggested animal or any new one. */
export const isDailyLesson = (p: Progress, animals: Animal[], animalId: string, today: string) =>
  !isDoneToday(p, today) && (!p.collected.includes(animalId) || todaysAnimal(p, animals, today).id === animalId);

/**
 * Records a finished lesson on any animal the player chose. The first of the day earns XP and counts for the streak.
 * Later ones that day only add a new animal to the collection, so rushing earns no points.
 */
export function finishLesson(
  p: Progress, animals: Animal[], animalId: string, correct: number, asked: number, today: string,
): { progress: Progress; gained: number } {
  if (isDailyLesson(p, animals, animalId, today)) return completeLesson(p, animalId, correct, asked, today);
  if (p.collected.includes(animalId)) return { progress: p, gained: 0 };
  return { gained: 0, progress: { ...p, collected: [...p.collected, animalId], correct: p.correct + correct, answered: p.answered + asked } };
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

/** Today's outdoor mission. It changes at midnight and goes through the whole list before repeating. Nothing is saved for this. */
export function todaysMission<T>(missions: T[], today: string): T {
  const turn = daysBetween('2026-12-28', today) % missions.length;
  return missions[(turn + missions.length) % missions.length]; // a date before the first day still gives a mission
}

/** Other missions the player can still work on: unfinished, or finished without seeing the animal. */
export const earlierMissions = <T extends { id: string }>(p: Progress, missions: T[], todaysId: string): T[] =>
  missions.filter((m) => m.id !== todaysId && (p.missions[m.id]?.run || p.missions[m.id]?.result?.spotted === false));

const withMission = (p: Progress, id: string, record: MissionRecord): Progress => ({ ...p, missions: { ...p.missions, [id]: record } });

/** Moves the player to a step of a mission. An earlier result is kept. */
export function setMissionRun(p: Progress, id: string, run: MissionRun): Progress {
  const old = p.missions[id];
  if (old?.run?.step === run.step && old.run.seen === run.seen) return p;
  return withMission(p, id, { ...old, run, result: old?.result ?? null });
}

/**
 * Records the answer. A right one finishes the mission. A wrong one returns it to the lesson, and the player can try again right away.
 * Only works at the answer step, so a second tap changes nothing. Gives no XP.
 */
export function answerMission(p: Progress, id: string, choice: string, right: boolean): Progress {
  const old = p.missions[id];
  if (old?.run?.step !== 'answer') return p;
  // `seen` is kept, so a wrong answer never costs the player a sighting.
  if (!right) return withMission(p, id, { run: { step: 'learn', seen: old.run.seen }, result: old.result });
  // Once spotted, always spotted, even if a replay ends in "Didn't see it".
  return withMission(p, id, { run: null, result: { spotted: old.run.seen || old.result?.spotted === true, choice, right } });
}

/** Turns a finished "Still to spot" mission into "Spotted". */
export function markSpotted(p: Progress, id: string): Progress {
  const old = p.missions[id];
  if (!old?.result || old.result.spotted) return p;
  return withMission(p, id, { ...old, result: { ...old.result, spotted: true } });
}
