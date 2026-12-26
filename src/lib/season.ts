export type Season = 'winter' | 'spring' | 'summer' | 'fall';

/** The season for a local calendar day such as "2026-12-26". Northern Hemisphere, in whole months. */
export function seasonOf(day: string): Season {
  const month = Number(day.slice(5, 7));
  if (month === 12 || month <= 2) return 'winter';
  return month <= 5 ? 'spring' : month <= 8 ? 'summer' : 'fall';
}

// The phone's status bar color. It matches --bg in styles.css and seasons.css.
const standardBar = { light: '#edf2ee', dark: '#0d1814' };
const bars: Partial<Record<Season, typeof standardBar>> = { winter: { light: '#e3ecf5', dark: '#0b1522' } };

/** Labels the page with the season. seasons.css does the rest. */
export function showSeason(season: Season) {
  document.documentElement.dataset.season = season;
  const bar = bars[season] ?? standardBar;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = m.media.includes('dark') ? bar.dark : bar.light; });
}
