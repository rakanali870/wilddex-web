import type { Season } from '../lib/season';

// Left position (%), size (px), start delay (s) and fall time (s). Everything lands within 5 seconds.
const flakes = [[4, 7, 0, 3.6], [11, 5, .7, 4], [19, 9, .3, 3.2], [27, 5, 1.1, 3.7], [34, 7, .1, 4.2], [42, 6, .9, 3.4], [50, 9, .5, 3.8],
  [58, 5, 0, 4.4], [65, 7, 1, 3.5], [73, 6, .4, 4], [80, 9, .8, 3.3], [87, 5, .2, 4.1], [94, 7, .6, 3.9]];

const pine = (x: number, h: number) => {
  const w = h * .3, top = 100 - h;
  return `M${x} ${top}l${w * .55} ${h * .4}h${-w * .25}l${w * .5} ${h * .5}H${x - w * .8}l${w * .5} ${-h * .5}h${-w * .25}z`;
};
const pines = [[14, 62], [38, 44], [62, 74], [92, 50], [128, 34], [236, 38], [268, 58], [296, 46], [326, 78], [354, 54], [384, 66]];

/** Decoration behind the page. Only winter is designed so far; other seasons show nothing. */
export function SeasonScene({ season, quiet }: { season: Season; quiet: boolean }) {
  if (season !== 'winter') return null;
  return (
    <div className={`scene ${quiet ? 'quiet' : ''}`} aria-hidden="true">
      <svg className="treeline" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice">
        <path className="pines" d={pines.map(([x, h]) => pine(x, h)).join('')} />
        <path className="drift" d="M0 98q70-16 150-4t140-4 110 4v36H0z" />
      </svg>
      {flakes.map(([left, size, delay, time]) => (
        <i key={left} className="flake" style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${time}s` }} />
      ))}
    </div>
  );
}
