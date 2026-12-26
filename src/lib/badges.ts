import type { Animal, Group } from './types';
import type { Progress } from './progress';

export interface Badge { id: string; name: string; how: string; have: number; need: number }

/** Badges are worked out from progress, so they can never disagree with it. */
export function badges(p: Progress, animals: Animal[]): Badge[] {
  const got = animals.filter((a) => p.collected.includes(a.id));
  const threatened = got.filter((a) => ['VU', 'EN', 'CR'].includes(a.iucn)).length;
  const b = (id: string, name: string, how: string, have: number, need: number): Badge => ({ id, name, how, have: Math.min(have, need), need });
  const group = (g: Group, name: string) => {
    const total = animals.filter((a) => a.group === g).length;
    return b(`all-${g}`, name, `Collect every ${g.toLowerCase()}`, got.filter((a) => a.group === g).length, total);
  };
  return [
    b('first', 'First find', 'Finish your first lesson', got.length, 1),
    b('ten', 'Field guide', 'Collect 10 animals', got.length, 10),
    b('half', 'Halfway wild', 'Collect 25 animals', got.length, 25),
    b('all', 'Full WildDex', `Collect all ${animals.length} animals`, got.length, animals.length),
    b('week', 'Week of wonder', 'Reach a 7 day streak', p.bestStreak, 7),
    b('month', 'Creature of habit', 'Reach a 30 day streak', p.bestStreak, 30),
    b('checkpoint', 'Checkpoint cleared', 'Pass a checkpoint', p.checkpointsPassed, 1),
    b('spotter', 'Out in the wild', 'Log your first sighting', p.sightings.length, 1),
    b('naturalist', 'Local naturalist', 'Spot 5 different animals', new Set(p.sightings.map((s) => s.animalId)).size, 5),
    b('guardian', 'Guardian', 'Learn about 10 threatened animals', threatened, 10),
    b('practice', 'Sharp memory', 'Answer 50 practice questions', p.practiced, 50),
    group('Mammal', 'Mammal expert'), group('Bird', 'Bird expert'), group('Reptile', 'Reptile expert'),
    group('Amphibian', 'Amphibian expert'), group('Fish', 'Fish expert'), group('Invertebrate', 'Invertebrate expert'),
  ];
}
