import { missionSteps, newProgress, type MissionRecord, type MissionResult, type MissionRun, type Progress, type Sighting } from './progress';

export const KEY = 'wilddex.progress';

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
const strings = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && x.length < 200))] : []);
const isSighting = (v: unknown): v is Sighting => isObject(v) && typeof v.id === 'string' && typeof v.animalId === 'string' && isDay(v.day) && typeof v.note === 'string';

function missionRun(v: unknown): MissionRun | null {
  if (!isObject(v) || typeof v.seen !== 'boolean') return null;
  const step = missionSteps.find((s) => s === v.step);
  return step ? { step, seen: v.seen } : null;
}
function missionResult(v: unknown): MissionResult | null {
  if (!isObject(v) || typeof v.spotted !== 'boolean') return null;
  return { spotted: v.spotted, choice: typeof v.choice === 'string' ? v.choice : '', right: v.right === true };
}
/** Damaged missions are repaired or dropped one by one, so they never cost the player the rest of the save. */
function missionRecords(v: unknown): Record<string, MissionRecord> {
  if (!isObject(v)) return {};
  return Object.fromEntries(Object.entries(v)
    .map(([id, v]): [string, MissionRecord] => {
      const m = isObject(v) ? v : {};
      // Saves from December 2026 may hold `missedOn`, from when a wrong answer closed the question for a day. It is dropped here.
      return [id, { run: missionRun(m.run), result: missionResult(m.result) }];
    })
    .filter(([, m]) => m.run || m.result));
}

/**
 * Turns saved or imported data into safe progress, or null if it isn't a WildDex save.
 * Fields added after version 1 get their starting value, so old saves keep working.
 */
export function parseProgress(data: unknown): Progress | null {
  if (!isObject(data) || data.version !== 1 || !Array.isArray(data.collected)) return null;
  return {
    ...newProgress(),
    xp: count(data.xp), streak: count(data.streak), bestStreak: Math.max(count(data.bestStreak), count(data.streak)),
    lastDay: isDay(data.lastDay) ? data.lastDay : null,
    lastAnimalId: typeof data.lastAnimalId === 'string' ? data.lastAnimalId : null,
    collected: strings(data.collected), days: strings(data.days).filter(isDay),
    correct: count(data.correct), answered: count(data.answered), checkpointsPassed: count(data.checkpointsPassed),
    missed: strings(data.missed), practiced: count(data.practiced),
    sightings: Array.isArray(data.sightings) ? data.sightings.filter(isSighting).map(({ id, animalId, day, note }: Sighting) => ({ id, animalId, day, note: note.slice(0, 280) })) : [],
    missions: missionRecords(data.missions),
  };
}

export function parseText(text: string): Progress | null {
  try { return parseProgress(JSON.parse(text)); } catch { return null; }
}

/** Reads saved progress. A damaged save is set aside under another name instead of being overwritten. */
export function loadProgress(): Progress {
  try {
    const text = localStorage.getItem(KEY);
    if (!text) return newProgress();
    const saved = parseText(text);
    if (saved) return saved;
    localStorage.setItem(`${KEY}.damaged`, text);
  } catch { /* storage is blocked; play without saving */ }
  return newProgress();
}

export function saveProgress(p: Progress): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(p)); return true; } catch { return false; }
}
