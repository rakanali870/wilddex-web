/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { seasons } from './lib/season';

const css = readFileSync('src/seasons.css', 'utf8');

const light = (hex: string) => {
  const full = hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join('')}` : hex;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

it.each(seasons)('%s text is readable in light and dark mode', (season) => {
  const blocks = [...css.matchAll(new RegExp(`data-season='${season}'\\] \\{([^}]*--bg[^}]*)\\}`, 'g'))];
  expect(blocks).toHaveLength(2);
  for (const [, block] of blocks) {
    const color = Object.fromEntries([...block.matchAll(/--([\w-]+): (#\w+)/g)].map((m) => [m[1], m[2]]));
    const pairs = [...['ink', 'muted'].flatMap((t) => ['bg', 'surface', 'sunk', 'scene'].map((b) => [t, b])), ['accent', 'bg'], ['accent', 'surface'], ['accent-ink', 'accent']];
    for (const [text, back] of pairs) expect(contrast(color[text], color[back]), `${text} on ${back}`).toBeGreaterThanOrEqual(4.5);
  }
});
