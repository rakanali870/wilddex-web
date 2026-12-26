import { memo } from 'react';
import type { ReactNode } from 'react';
import type { Season } from '../lib/season';

/** Repeats the same list on every load: left (%), size (0 to 1), seconds to cross the screen, head start. */
const bits = Array.from({ length: 10 }, (_, i) => ({ left: (i * 37 + 5) % 100, size: ((i * 13) % 10) / 10, time: 13 + ((i * 7) % 11), start: (i * 5.3) % 24 }));
const looks: Record<Exclude<Season, 'winter'>, { min: number; max: number; slow: number }> = {
  spring: { min: 7, max: 11, slow: 1.3 }, summer: { min: 3, max: 5, slow: 2 }, fall: { min: 9, max: 14, slow: 1.2 },
};

const pine = (x: number, h: number) => {
  const w = h * .3;
  return `M${x} ${100 - h}l${w * .55} ${h * .4}h${-w * .25}l${w * .5} ${h * .5}H${x - w * .8}l${w * .5} ${-h * .5}h${-w * .25}z`;
};
const round = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const blossom = (x: number, h: number) => `M${x - 1.5} 104V${104 - h}h3V104z${round(x, 98 - h, h * .3)}${round(x - h * .27, 106 - h, h * .23)}${round(x + h * .27, 105 - h, h * .24)}`;
const blade = (x: number, h: number, lean: number) => `M${x} 130Q${x + lean * .2} ${130 - h * .6} ${x + lean} ${130 - h}Q${x + lean * .4 + 3} ${130 - h * .5} ${x + 4} 130z`;
const ground = <path d="M0 100q70-14 150-4t140-4 110 4v34H0z" />;

const scenery: Record<Season, ReactNode> = {
  winter: <><path d={[[14, 62], [38, 44], [62, 74], [92, 50], [128, 34], [236, 38], [268, 58], [296, 46], [326, 78], [354, 54], [384, 66]].map(([x, h]) => pine(x, h)).join('')} />{ground}</>,
  // Cherry trees, as around the Tidal Basin.
  spring: <><path d={[[34, 62], [88, 44], [300, 50], [356, 70]].map(([x, h]) => blossom(x, h)).join('')} />
    <path className="bloom" d={[[24, 42], [42, 34], [50, 50], [84, 56], [96, 62], [292, 54], [308, 48], [340, 36], [358, 26], [374, 42]].map(([x, y]) => round(x, y, 3)).join('')} />{ground}</>,
  // A meadow and a low sun.
  summer: <><path className="bloom" d={round(318, 52, 24)} /><path className="far" d="M0 92q90-26 200-8t200-10v56H0z" />
    <path d={Array.from({ length: 58 }, (_, i) => blade(i * 7, 26 + ((i * 17) % 34), ((i * 11) % 19) - 9)).join('')} /></>,
  // Blue Ridge ridgelines and bare trees.
  fall: <><path className="far" d="M0 62q50-26 104-10t92-14 104 16 100-14v90H0z" /><path d="M0 92q60-20 130-6t130-8 140 6v46H0z" />
    <path d="M52 96V50M52 70L38 54M52 64L66 46M52 58L44 44M342 92V40M342 64L324 46M342 58L360 38M342 50L334 34" strokeWidth="2.5" fill="none" strokeLinecap="round" /></>,
};

/** Decoration behind every screen. It never takes taps, and screen readers skip it. */
export const SeasonScene = memo(function SeasonScene({ season }: { season: Season }) {
  return (
    <div className={`scene ${season}`} aria-hidden="true">
      <svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice">{scenery[season]}</svg>
      {/* Three sheets of flakes instead of dozens of separate ones: much less work for a phone. */}
      {season === 'winter' ? ['near', 'mid', 'back'].map((s) => <i key={s} className={`snow ${s}`} />) : bits.map(({ left, size, time, start }) => {
        const { min, max, slow } = looks[season];
        const px = min + size * (max - min);
        return <i key={left} className="bit" style={{ left: `${left}%`, width: px, height: px, animationDuration: `${time * slow}s`, animationDelay: `${-start * slow}s` }} />;
      })}
    </div>
  );
});
