# WildDex version 1 spec

Status: built. Only item 7 below is still open.

## What it is
One animal a day. Read three short cards, answer three questions, keep your streak, and add the animal to your collection. A day's lesson takes about three minutes.

**Audience:** general, family-friendly. Not marketed to children under 13.

**Form:** a web app that installs to a phone's home screen and works offline. No accounts, server, ads, tracking or paid services.

## Finished means
All of these are true on a real phone, at the public web address:

1. A new player can finish today's lesson and see the animal in their collection.
2. Closing and reopening the app keeps XP, streak and collection.
3. A second lesson on the same day gives no extra XP.
4. Missing a day resets the streak. The best streak is kept.
5. After every five animals, a checkpoint opens.
6. The app installs to the home screen and opens in airplane mode.
7. 50 animals are included, each with checked sources. **(50 included; 18 have key facts checked)**
8. `npm test` and `npm run build` both pass.

## Screens
| Screen | What it does |
|---|---|
| Today | Today's animal, start button, streak, week view, level bar, checkpoint when due |
| Lesson | Three cards with tap-to-reveal, then three questions with feedback |
| Results | XP earned, score, streak, new card |
| Collection | Collected and locked cards, filter by group, detail page with sources |
| Field log | "I saw this animal": pick an animal, date, optional note |
| Practice | Five mixed questions, missed ones first |
| Progress | Level, streak, accuracy, 17 badges, conservation status counts, backup, restore and erase |

## Rules (already coded in `src/lib/progress.ts`)
- 10 XP per correct answer, 20 XP per lesson, 10 XP bonus when the streak is 2 or more.
- 100 XP per level.
- A checkpoint covers five animals: five questions, four correct to pass, 50 XP, unlimited retries.
- A day is the player's local calendar day.

## Field log
This is the version 1 answer to the "Pokemon Go" idea: it rewards going outside without needing maps. It never asks for or stores location. A sighting gives a badge on that animal's card, not XP, because the app can't verify it.

## Not in version 1
Accounts, leaderboards, maps, GPS, photo identification, notifications, payments, app stores, AI-generated facts shown without checking.

The reasons behind these choices are in `docs/DOCUMENTATION.md`.
