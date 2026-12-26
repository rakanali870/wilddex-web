import { expect, it } from 'vitest';
import { seasonOf } from './season';

it.each([
  ['2026-11-30', 'fall'], ['2026-12-01', 'winter'], ['2027-01-15', 'winter'], ['2028-02-29', 'winter'],
  ['2027-03-01', 'spring'], ['2027-05-31', 'spring'], ['2027-06-01', 'summer'], ['2027-08-31', 'summer'], ['2027-09-01', 'fall'],
])('%s is in %s', (day, season) => expect(seasonOf(day)).toBe(season));
