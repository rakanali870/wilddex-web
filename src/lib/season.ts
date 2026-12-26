export type Season = 'winter' | 'spring' | 'summer' | 'fall';

/** The season for a local calendar day such as "2026-12-26". Northern Hemisphere, in whole months. */
export function seasonOf(day: string): Season {
  const month = Number(day.slice(5, 7));
  if (month === 12 || month <= 2) return 'winter';
  return month <= 5 ? 'spring' : month <= 8 ? 'summer' : 'fall';
}

export const seasons: Season[] = ['winter', 'spring', 'summer', 'fall'];

// The phone's status bar color. It matches --bg in seasons.css.
const bars: Record<Season, { light: string; dark: string }> = {
  winter: { light: '#dfe8f0', dark: '#0e1620' }, spring: { light: '#eef2e8', dark: '#111711' },
  summer: { light: '#f5f1e1', dark: '#0f1819' }, fall: { light: '#f1e8df', dark: '#18120e' },
};

/** Labels the page with the season. seasons.css does the rest. */
export function showSeason(season: Season) {
  document.documentElement.dataset.season = season;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = bars[season][m.media.includes('dark') ? 'dark' : 'light']; });
}
