import { describe, expect, it } from 'vitest';
import { photos } from '../data/photos';
import { animals } from '../data/animals';
import { badges } from './badges';
import { checkpointDue, completeLesson, dayKey, finishLesson, isDailyLesson, daysBetween, earlierMissions, answerMission, isClockBehind, isDoneToday, level, liveStreak, markSpotted, newProgress, passCheckpoint, setMissionRun, todaysAnimal, todaysMission, type Progress } from './progress';
import { ask, noteAnswers, practiceQuiz } from './questions';
import { parseProgress, parseText } from './storage';

const play = (days: string[]): Progress =>
  days.reduce((p, d) => completeLesson(p, todaysAnimal(p, animals, d).id, 3, 3, d).progress, newProgress());
const january = (count: number) => Array.from({ length: count }, (_, i) => dayKey(new Date(2027, 0, i + 1)));

describe('streaks', () => {
  it('grows on consecutive days, across the new year', () => expect(play(['2026-12-30', '2026-12-31', '2027-01-01']).streak).toBe(3));
  it('stays visible the next day and drops after a missed day', () => {
    const p = play(['2026-12-26', '2026-12-27']);
    expect([liveStreak(p, '2026-12-28'), liveStreak(p, '2026-12-29')]).toEqual([2, 0]);
  });
  it('restarts at 1 and keeps the best', () => {
    const p = play(['2026-12-01', '2026-12-02', '2026-12-05']);
    expect([p.streak, p.bestStreak]).toEqual([1, 2]);
  });
  it('is not affected by daylight saving', () => expect(daysBetween('2027-03-13', '2027-03-15')).toBe(2));
});

describe('choosing any animal', () => {
  const day = '2026-12-26';
  const finish = (p: Progress, id: string, d = day) => finishLesson(p, animals, id, 2, 3, d);
  it('counts the first lesson of the day, whichever new animal it is', () => {
    const { progress, gained } = finish(newProgress(), 'okapi');
    expect([gained, progress.streak, progress.collected, todaysAnimal(progress, animals, day).id]).toEqual([40, 1, ['okapi'], 'okapi']);
  });
  it('collects more animals the same day with no extra XP or streak', () => {
    const first = finish(newProgress(), 'okapi').progress;
    const { progress, gained } = finish(first, 'saiga');
    expect(progress).toEqual({ ...first, collected: ['okapi', 'saiga'], correct: 4, answered: 6 });
    expect(gained).toBe(0);
  });
  it('changes nothing when a collected animal is replayed, even on a new day', () => {
    const p = finish(newProgress(), 'okapi').progress;
    expect(finish(p, 'okapi').progress).toBe(p);
    expect(finish(p, 'okapi', '2026-12-27').progress).toBe(p);
  });
  it('still collects when the clock is behind, but earns nothing', () => {
    const p = finish(newProgress(), 'okapi').progress;
    expect(finish(p, 'saiga', '2026-12-25')).toMatchObject({ gained: 0, progress: { lastDay: day, collected: ['okapi', 'saiga'] } });
  });
  it('keeps a daily review going once everything is collected', () => {
    const p = { ...newProgress(), collected: animals.map((a) => a.id) };
    expect(isDailyLesson(p, animals, todaysAnimal(p, animals, day).id, day)).toBe(true);
    expect(finish(p, todaysAnimal(p, animals, day).id).gained).toBe(40);
  });
  it('makes checkpoints come due one at a time after a long session', () => {
    const p = animals.slice(0, 10).reduce((q, a) => finish(q, a.id).progress, newProgress());
    expect(checkpointDue(p)).toEqual(animals.slice(0, 5).map((a) => a.id));
    expect(checkpointDue(passCheckpoint(p))).toEqual(animals.slice(5, 10).map((a) => a.id));
  });
});

describe('rewards', () => {
  it('pays 50 on day one and 60 with the streak bonus', () => {
    expect(play(january(1)).xp).toBe(50);
    expect(play(january(2)).xp).toBe(110);
    expect(level(play(january(2)))).toBe(2);
  });
  it('never pays twice in a day or when the clock goes back', () => {
    const p = play(['2026-12-26']);
    expect(completeLesson(p, 'okapi', 3, 3, '2026-12-26').gained).toBe(0);
    expect(completeLesson(p, 'okapi', 3, 3, '2026-12-25').gained).toBe(0);
  });
});

describe('a clock that is behind', () => {
  const p = play(['2026-12-26', '2026-12-27']);
  it('counts as done, so no lesson is offered that could not be saved', () => {
    expect([isClockBehind(p, '2026-12-26'), isDoneToday(p, '2026-12-26')]).toEqual([true, true]);
    expect(todaysAnimal(p, animals, '2026-12-26').id).toBe(p.lastAnimalId);
  });
  it('changes no progress, and opens the next animal once the date catches up', () => {
    expect(completeLesson(p, animals[2].id, 3, 3, '2026-12-26').progress).toBe(p);
    expect([isClockBehind(p, '2026-12-28'), isDoneToday(p, '2026-12-28')]).toEqual([false, false]);
    expect(todaysAnimal(p, animals, '2026-12-28').id).toBe(animals[2].id);
  });
  it('never applies to a new player', () => expect(isDoneToday(newProgress(), '2026-12-26')).toBe(false));
});

describe('daily animal and checkpoints', () => {
  it('keeps the finished animal today and offers a new one tomorrow', () => {
    const p = play(['2026-12-26']);
    expect(todaysAnimal(p, animals, '2026-12-26').id).toBe(animals[0].id);
    expect(todaysAnimal(p, animals, '2026-12-27').id).toBe(animals[1].id);
  });
  it('never repeats until all are collected, then keeps going', () => {
    expect(play(january(animals.length)).collected).toHaveLength(animals.length);
    expect(play(january(animals.length + 5)).days).toHaveLength(animals.length + 5);
  });
  it('opens a checkpoint at five animals, once', () => {
    const p = play(january(5));
    expect(checkpointDue(play(january(4)))).toBeNull();
    expect(checkpointDue(p)).toHaveLength(5);
    expect(checkpointDue(passCheckpoint(p))).toBeNull();
    expect(passCheckpoint(p).xp - p.xp).toBe(50);
  });
  it('lets a player catch up on checkpoints they skipped', () => {
    const p = passCheckpoint(play(january(10)));
    expect(checkpointDue(p)).toEqual(p.collected.slice(5, 10));
  });
});

describe('questions', () => {
  it('shuffles answers without losing any', () => {
    const a = ask(animals[0], 0);
    expect([...a.options].sort()).toEqual([a.question.correct, ...a.question.wrong].sort());
    const spots = new Set(Array.from({ length: 200 }, () => ask(animals[0], 0)).map((x) => x.options.indexOf(x.question.correct)));
    expect(spots.size).toBe(4);
  });
  it('practices missed questions first, and only from collected animals', () => {
    const p = { ...play(january(4)), missed: [`${animals[2].id}:1`] };
    const quiz = practiceQuiz(p, animals);
    expect(quiz).toHaveLength(5);
    expect(quiz.map((q) => q.key)).toContain(p.missed[0]);
    expect(quiz.every((q) => p.collected.includes(q.animal.id))).toBe(true);
    expect(practiceQuiz(newProgress(), animals)).toEqual([]);
  });
  it('adds wrong answers to the list and removes right ones', () => {
    const p = noteAnswers(newProgress(), [{ key: 'a:0', right: false }, { key: 'b:0', right: false }]);
    expect(noteAnswers(p, [{ key: 'a:0', right: true }]).missed).toEqual(['b:0']);
  });
});

describe('saved progress', () => {
  it('survives a save and load', () => {
    const p = play(january(6));
    expect(parseText(JSON.stringify(p))).toEqual(p);
  });
  it('loads a save from before practice and the field log existed', () => {
    const { missed, sightings, practiced, ...old } = play(january(2));
    expect(parseProgress(old)).toMatchObject({ xp: 110, missed: [], sightings: [], practiced: 0 });
  });
  it('rejects things that are not a save', () => {
    for (const bad of ['', 'hello', '[]', 'null', '{}', '{"version":9,"collected":[]}']) expect(parseText(bad)).toBeNull();
  });
  it('repairs damaged values', () => {
    const p = parseProgress({ version: 1, collected: ['okapi', 'okapi', 5], xp: 'lots', streak: -4, lastDay: 'yesterday', sightings: [{}, null] })!;
    expect([p.collected, p.xp, p.streak, p.lastDay, p.sightings]).toEqual([['okapi'], 0, 0, null, []]);
  });
});

describe('missions', () => {
  const finish = (p: Progress, seen: boolean) => answerMission(setMissionRun(p, 'm', { step: 'answer', seen }), 'm', 'A', true);

  it('loads an old save with every value unchanged and no missions', () => {
    const old = {
      version: 1, xp: 110, streak: 2, bestStreak: 4, lastDay: '2026-12-26', lastAnimalId: 'red-panda',
      collected: ['okapi', 'red-panda'], days: ['2026-12-25', '2026-12-26'], correct: 6, answered: 6, checkpointsPassed: 0,
      missed: ['okapi:1'], sightings: [{ id: 's1', animalId: 'okapi', day: '2026-12-26', note: 'At the zoo' }], practiced: 5,
    };
    expect(parseText(JSON.stringify(old))).toEqual({ ...old, missions: {} });
  });
  it('keeps a run and a result through a save and load', () => {
    const p = setMissionRun(finish(play(january(2)), true), 'm', { step: 'find', seen: false });
    expect(p.missions.m).toEqual({ run: { step: 'find', seen: false }, result: { spotted: true, choice: 'A', right: true } });
    expect(parseText(JSON.stringify(p))).toEqual(p);
  });
  it('repairs damaged missions and keeps the rest of the save', () => {
    const p = play(january(2));
    for (const missions of [null, 'x', 5, []]) expect(parseProgress({ ...p, missions })).toEqual(p);
    const missions = {
      badRun: { run: { step: 'fly', seen: true }, result: { spotted: true, choice: 'A', right: true } },
      badSeen: { run: { step: 'find', seen: 'yes' }, result: { spotted: false } },
      badResult: { run: { step: 'tips', seen: false }, result: { spotted: 'yes', choice: 'A', right: true } },
      neither: { run: null, result: {} },
      notARecord: 7,
    };
    expect(parseProgress({ ...p, missions })).toEqual({ ...p, missions: {
      badRun: { run: null, result: { spotted: true, choice: 'A', right: true } },
      badSeen: { run: null, result: { spotted: false, choice: '', right: false } },
      badResult: { run: { step: 'tips', seen: false }, result: null },
    } });
  });
  it('finishes once, without touching XP, the streak or lesson days', () => {
    const p = play(january(2));
    const done = finish(p, false);
    expect(done).toEqual({ ...p, missions: { m: { run: null, result: { spotted: false, choice: 'A', right: true } } } });
    expect(answerMission(done, 'm', 'B', false)).toBe(done);
    for (const step of ['learn', 'find', 'tips'] as const) {
      const early = setMissionRun(p, 'm', { step, seen: true });
      expect(answerMission(early, 'm', 'A', true), step).toBe(early);
    }
  });
  it('sends a wrong answer back to the lesson, keeps the sighting and allows a retry right away', () => {
    const p = play(january(2));
    const missed = answerMission(setMissionRun(p, 'm', { step: 'answer', seen: true }), 'm', 'B', false);
    expect(missed).toEqual({ ...p, missions: { m: { run: { step: 'learn', seen: true }, result: null } } });
    expect(parseText(JSON.stringify(missed))).toEqual(missed); // a reload changes nothing

    const again = setMissionRun(missed, 'm', { step: 'answer', seen: true });
    expect(answerMission(again, 'm', 'A', true).missions.m).toEqual({ run: null, result: { spotted: true, choice: 'A', right: true } });
  });
  it('keeps the finished card when a replay is answered wrong', () => {
    const replay = setMissionRun(finish(newProgress(), true), 'm', { step: 'answer', seen: false });
    expect(answerMission(replay, 'm', 'B', false).missions.m.result).toEqual({ spotted: true, choice: 'A', right: true });
  });
  it('frees a player whose save was locked by the old one-day wait', () => {
    for (const step of ['learn', 'find', 'tips', 'answer'] as const) {
      const locked = { ...play(january(2)), missions: { m: { run: { step, seen: true }, result: null, missedOn: '2026-12-28' } } };
      const loaded = parseText(JSON.stringify(locked))!;
      expect(loaded.missions.m).toEqual({ run: { step, seen: true }, result: null });
      expect({ ...loaded, missions: {} }).toEqual({ ...locked, missions: {} });
      const asking = setMissionRun(loaded, 'm', { step: 'answer', seen: true });
      expect(answerMission(asking, 'm', 'A', true).missions.m.result).toEqual({ spotted: true, choice: 'A', right: true });
    }
  });
  it('stays spotted when a replay ends in "Didn\'t see it"', () => {
    expect(finish(finish(newProgress(), true), false).missions.m.result?.spotted).toBe(true);
  });
  it('marks only a finished mission that is still to spot', () => {
    const started = setMissionRun(newProgress(), 'm', { step: 'find', seen: false });
    const spotted = finish(newProgress(), true);
    for (const p of [newProgress(), started, spotted]) expect(markSpotted(p, 'm')).toBe(p);
    const unspotted = finish(newProgress(), false);
    expect(markSpotted(unspotted, 'm').missions.m.result).toEqual({ spotted: true, choice: 'A', right: true });
  });
  it('changes the mission every day and uses each one before repeating', () => {
    const list = ['a', 'b', 'c', 'd', 'e'];
    const week = ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02'].map((d) => todaysMission(list, d));
    expect(week).toEqual(['a', 'b', 'c', 'd', 'e', 'a']);
    expect(todaysMission(list, '2026-12-27')).toBe('e'); // a clock set before the first day
    expect(todaysMission(['a'], '2027-03-05')).toBe('a');
  });
  it('keeps unfinished and unspotted missions within reach on later days', () => {
    const list = ['open', 'unseen', 'spotted', 'new', 'today'].map((id) => ({ id }));
    let p = newProgress();
    for (const id of ['open', 'today']) p = setMissionRun(p, id, { step: 'find', seen: false });
    for (const id of ['unseen', 'spotted']) p = answerMission(setMissionRun(p, id, { step: 'answer', seen: id === 'spotted' }), id, 'A', true);
    expect(earlierMissions(p, list, 'today').map((m) => m.id)).toEqual(['open', 'unseen']);
  });
  it('starts empty in a new or erased save', () => expect(newProgress().missions).toEqual({}));
});

describe('badges', () => {
  it('starts with none and ends with every collection badge', () => {
    expect(badges(newProgress(), animals).filter((b) => b.have >= b.need)).toEqual([]);
    const full = badges(play(january(animals.length)), animals);
    for (const id of ['all', 'month', 'guardian', 'all-Mammal', 'all-Fish']) expect(full.find((b) => b.id === id)).toSatisfy((b) => b.have >= b.need);
  });
});

describe('animal content', () => {
  it('has 50 animals with unique ids and names', () => {
    expect(animals).toHaveLength(50);
    expect(new Set(animals.map((a) => a.id)).size).toBe(50);
    expect(new Set(animals.map((a) => a.name)).size).toBe(50);
  });
  it('has a credited photo for every animal', () => {
    expect(Object.keys(photos).sort()).toEqual(animals.map((a) => a.id).sort());
    for (const p of Object.values(photos)) {
      for (const text of [p.src, p.alt, p.credit]) expect(text).toBeTruthy();
      // Only licenses that allow reuse and cropping: no "NC" or "ND".
      expect(p.license).toMatch(/^(CC0|CC BY(-SA)? [\d.]+( de)?|Public domain)$/);
      for (const url of [p.page, p.licenseUrl]) expect(url).toMatch(/^https:\/\//);
    }
  });
  it.each(animals.map((a) => [a.id, a] as const))('%s is complete', (id, a) => {
    expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
    expect(a.lessons).toHaveLength(3);
    expect(a.quiz).toHaveLength(3);
    for (const l of a.lessons) expect(l.body.split(' ').length).toBeLessThanOrEqual(70);
    for (const q of a.quiz) {
      expect(new Set([q.correct, ...q.wrong]).size).toBe(4);
      expect(q.explanation).toBeTruthy();
    }
    for (const s of a.sources) expect(s).toMatch(/^https:\/\//);
  });
  it('keeps white text readable on every card color', () => {
    const light = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    // Text sits on the first color, so it needs 4.5 to 1. The second is behind the drawing.
    for (const a of animals) {
      expect(1.05 / (light(a.colors[0]) + 0.05), a.id).toBeGreaterThanOrEqual(4.5);
      expect(1.05 / (light(a.colors[1]) + 0.05), a.id).toBeGreaterThanOrEqual(3);
    }
  });
});
