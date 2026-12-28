# WildDex

A phone-first web app that gets people to notice animal behavior, first on the screen and then outside.

**[Open the live app](https://rakanali870.github.io/wilddex-web/)**. It works in any modern browser, needs no account, and installs on a phone.

| Today | Outdoor mission | Safety | Animals |
|---|---|---|---|
| ![The Today screen, led by a mission about squirrels](docs/screenshots/today.png) | ![A mission step listing what to look for on a deer](docs/screenshots/find.png) | ![Safety steps for an animal that looks hurt](docs/screenshots/safety.png) | ![The Animals screen, with search and filters](docs/screenshots/animals.png) |

## What it does
- **Outdoor missions:** a short lesson on one behavior, what to look for outside, then a question. There are five, chosen for winter in Northern Virginia, and the mission changes each day.
- **50 animals to read about:** a short lesson, a three-question quiz and a longer summary for each. Finishing a lesson collects the animal.
- **Help when something goes wrong:** steps for bites and for hurt, young or strange-acting animals, taken only from Virginia state agencies.
- **Progress:** XP, streaks, checkpoints, badges, practice for missed questions and a log of sightings.
- **Offline and private:** it works without a connection after the first visit. Progress stays on the device, with backup and restore.

## Decisions behind it
- **Not seeing the animal never blocks progress.** Wildlife doesn't follow a schedule, so a mission can be finished without a sighting and updated later.
- **Missions give no XP.** The app can't verify a sighting, and points would reward tapping instead of looking.
- **A wrong answer can be retried right away.** An earlier version made players wait a day. That was removed because it left them with nothing to do.
- **Every animal is open from the start.** Animals used to be locked behind daily lessons. Now collecting is a reward, not a gate.
- **Safety advice leaves gaps instead of guessing.** Anything the official pages didn't cover was left out, and a test fails when a page hasn't been rechecked for a year.

The full list, with reasons and rejected options, is in [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).

## How it's built
React, TypeScript, Vite and plain CSS. The only runtime packages are React and one self-hosted font.

- **One place for the rules.** XP, streaks, checkpoints and missions are plain functions in [src/lib/progress.ts](src/lib/progress.ts), separate from the screens and easy to test.
- **Careful saves.** Progress is checked when it loads. Damaged missions are repaired or dropped one by one, and older saves still work.
- **225 automated tests** cover the rules, old and damaged saves, content completeness, and text contrast in every season's colors, light and dark.
- **Automatic publishing.** GitHub Actions runs the tests and the build on every push, and publishes only if both pass.

## Run it
You need [Node.js](https://nodejs.org) 22 or newer.

```
git clone https://github.com/rakanali870/wilddex-web.git
cd wilddex-web
npm install
npm run dev
```

Then open http://localhost:5173/. Use `npm test` for the tests and `npm run build` for the finished site.

## How AI was used
I built this with [Claude Code](https://claude.com/claude-code). It wrote most of the code, drafted the lessons and summaries, and ran the tests and browser checks. I set the direction, made the product decisions, gave feedback on each version and chose what to keep. The commit history credits Claude where it contributed.

## Status and limits
This is a finished portfolio project, and I'm not adding features.

- **Animal facts:** key facts are checked against sources for 18 of the 50 animals. The other 32 are marked in the app as drafts, and open questions are listed in [docs/CONTENT_REVIEW.md](docs/CONTENT_REVIEW.md).
- **Region:** the missions and safety steps are written for Virginia.
- **Testing:** it was tested in a desktop browser at phone size, not with screen readers or a study of real users.

## Photo credits
Every photo in the app is credited where it is the main picture. Photos in the screenshots above, all cropped: [gray squirrel](https://commons.wikimedia.org/wiki/File:Eastern_Grey_Squirrel_-_Sciurus_carolinensis,_Veteran%27s_Memorial_Park,_Woodbridge,_Virginia_%2839058599744%29.jpg) by Judy Gallagher, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [white-tailed deer](https://commons.wikimedia.org/wiki/File:White-tailed_Deer_with_Fawn_%2842828498502%29.jpg) by the U.S. Fish and Wildlife Service, public domain; [Greenland shark](https://commons.wikimedia.org/wiki/File:Somniosus_microcephalus_okeanos.jpg) by NOAA Okeanos Explorer Program, public domain; [axolotl](https://commons.wikimedia.org/wiki/File:Axolotl_ganz.jpg) by LoKiLeCh, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); [kākāpō](https://commons.wikimedia.org/wiki/File:K%C4%81k%C4%81p%C5%8D_at_Dunedin_Wildlife_Hospital.jpg) by Kimberley Collins, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0); [peacock mantis shrimp](https://commons.wikimedia.org/wiki/File:Odontodactylus_scyllarus_R%C3%A9union.jpg) by Cédric Péneau, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0); [red panda](https://commons.wikimedia.org/wiki/File:Red_Panda_%2824986761703%29.jpg) by Mathias Appel, [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en).
