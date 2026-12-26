import { newProgress, type Progress, type Sighting } from './progress';

export const KEY = 'wilddex.progress';

const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
const strings = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && x.length < 200))] : []);
const isSighting = (v: any): v is Sighting => !!v && typeof v.id === 'string' && typeof v.animalId === 'string' && isDay(v.day) && typeof v.note === 'string';

/**
 * Turns saved or imported data into safe progress, or null if it isn't a WildDex save.
 * Fields added after version 1 get their starting value, so old saves keep working.
 */
export function parseProgress(data: any): Progress | null {
  if (!data || typeof data !== 'object' || data.version !== 1 || !Array.isArray(data.collected)) return null;
  return {
    ...newProgress(),
    xp: count(data.xp), streak: count(data.streak), bestStreak: Math.max(count(data.bestStreak), count(data.streak)),
    lastDay: isDay(data.lastDay) ? data.lastDay : null,
    lastAnimalId: typeof data.lastAnimalId === 'string' ? data.lastAnimalId : null,
    collected: strings(data.collected), days: strings(data.days).filter(isDay),
    correct: count(data.correct), answered: count(data.answered), checkpointsPassed: count(data.checkpointsPassed),
    missed: strings(data.missed), practiced: count(data.practiced),
    sightings: Array.isArray(data.sightings) ? data.sightings.filter(isSighting).map(({ id, animalId, day, note }: Sighting) => ({ id, animalId, day, note: note.slice(0, 280) })) : [],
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
