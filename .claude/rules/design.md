---
paths:
  - "src/**/*.tsx"
  - "src/**/*.css"
---
# Design rules

A modern field guide for all ages, not a children's game.

- **Phone first:** design for 375 px, and it must still work at 320 px. Buttons are at least 44 px tall, work by keyboard, and never rely on color alone.
- **Colors:** use the variables in `src/seasons.css`, never raw colors in screens. Body text needs 4.5 to 1 contrast. `src/seasons.test.ts` checks this in every season, light and dark.
- **Type:** titles use `--title` at weight 600, everything else `--body`. No all-caps labels.
- **Shape:** flat buttons with 10 px corners, cards with 14 px corners and a thin border. No shadows, gradients, glows or emoji.
- **Spacing:** multiples of 4 px.
- **Reading:** one idea per card, main point first. Reuse `IdeaCard` and `IdeaDeck`.
- **Wording:** plain and calm, in sentence case. No exclamation marks, hype or guilt.
- **Motion:** only the seasonal drift loops. Everything stops with reduced motion.
- **Photos:** need alt text, credit, license and a link to the source.
