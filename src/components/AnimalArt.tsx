import type { Animal } from '../lib/types';
import { drawings } from './drawings';

const water = /sea|ocean|river|stream|water|reef|coast|lagoon|bay|swamp|lakes|deep/i;
const cold = /ice|arctic|mountain|cold/i;

/** The drawing on a simple backdrop that hints at the habitat. */
export function AnimalArt({ animal, hidden = false }: { animal: Animal; hidden?: boolean }) {
  const h = animal.habitat;
  // Drawn wider than the canvas, so it still reaches the edges of wide cards.
  const wave = (y: number) => `M-240 ${y}${'q20-9 40 0t40 0'.repeat(9)}v80H-240z`;
  const backdrop = cold.test(h) ? (
    <><path d="M-240 130l60-44 50 34 70-60 40 34 60-32 26 28 34-50 44 58 30-32 76 60 60-50 50 40 80-30v90H-240z" fill="#fff" opacity=".12" /><path d={wave(136)} fill="#fff" opacity=".12" /></>
  ) : water.test(h) ? (
    <><path d={wave(120)} fill="#fff" opacity=".1" /><path d={wave(138)} fill="#fff" opacity=".12" /><circle cx="214" cy="30" r="5" fill="#fff" opacity=".16" /><circle cx="203" cy="48" r="3" fill="#fff" opacity=".16" /></>
  ) : (
    <><circle cx="196" cy="34" r="22" fill="#fff" opacity=".12" /><path d="M-240 124q120 24 230 4 56-34 118-12t142-10 230 14v80H-240z" fill="#000" opacity=".13" /></>
  );
  return (
    <svg className={hidden ? 'art art-hidden' : 'art'} viewBox="0 0 240 160" role="img" aria-label={hidden ? 'Animal not collected yet' : `Drawing of a ${animal.name}`}>
      <g aria-hidden="true">{!hidden && backdrop}</g>
      {/* Fixed strings from drawings.ts, never user input. */}
      <g aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawings[animal.id] ?? '' }} />
    </svg>
  );
}
