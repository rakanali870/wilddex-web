# WildDex documentation

This records what was built, why each choice was made, and which tools were used. Sections 1 to 8 describe version 1.0, December 26, 2026. Section 9 covers the missions update. Where they disagree, section 9 and `SPEC.md` win.

## 1. How it was made

Claude wrote the code, lessons, quizzes and drawings in Anthropic's cloud workspace, from your Daily Creature prototype and `SPEC.md`. It was not typed inside VS Code, but the project opens there normally. If you describe this project on a resume or application, say that it was built with AI assistance and be specific about the parts you design, check and change yourself.

**Order of work**
1. Read the prototype and the WildDex roadmap to find what already existed.
2. Wrote the spec, then the XP, streak and checkpoint rules with tests.
3. Looked up facts most likely to be wrong or out of date for 18 species.
4. Wrote 43 new species and converted the original seven.
5. Drew all 50 animals in code and reviewed them on one sheet.
6. Built the screens, saving, offline support and icons.
7. Played through the finished app with an automated browser and fixed what it found.

## 2. How the code is organized

| Place | Job |
|---|---|
| `src/data/species/` | The lessons and quizzes, grouped by animal type |
| `src/data/missions/` | Mission content and photos, one file per unit |
| `src/data/animals.ts` | Puts all animals in play order |
| `src/lib/progress.ts` | XP, streak, daily animal and checkpoint rules |
| `src/lib/ideas.ts`, `src/components/Ideas.tsx` | Turn lessons into idea cards and show them |
| `src/lib/questions.ts` | Shuffling, checkpoint quizzes and practice |
| `src/lib/badges.ts` | The 17 badges |
| `src/lib/storage.ts` | Saving, loading, backup checks and repair |
| `src/lib/store.tsx` | Shares progress with every screen and notices a new day |
| `src/lib/season.ts`, `src/seasons.css` | Pick the season and its colors and decoration |
| `src/lib/router.ts` | Gives every screen an address |
| `src/data/photos/` | One photo per daily animal, with credits in `index.ts` |
| `src/components/` | Quiz and shared pieces |
| `src/screens/` | One file per screen |
| `scripts/sw.template.js` | Offline support |

**What happens when a lesson ends:** the Lesson screen counts right answers and calls `completeLesson` in `progress.ts`. That function returns new progress without changing the old. The store saves it, and every screen updates.

## 3. Functionality decisions

| Decision | Why | Trade-off |
|---|---|---|
| Web app, not Expo | Opens from a link, needs no store review, avoids the Expo Go version problem that broke the first try | No app store listing or push notifications |
| One new animal per day | A small daily goal is easier to keep, and 50 animals last about seven weeks | Keen players can't rush, so Practice gives them more to do |
| The next animal depends on your progress, not the date | Missing a day never skips an animal | Friends may be on different animals |
| Three cards, then three questions | Reading then recalling helps memory, and it stays near three minutes | Less depth per animal |
| Tap to reveal | Guessing first makes a fact more memorable | One extra tap |
| Lesson finish is worth 20 XP, each right answer 10 | Finishing always counts, so a hard quiz isn't a failure | Scores are simple |
| Streak bonus stays at 10 XP | Rewards coming back without making a lost streak feel costly | Less pressure than some apps |
| No streak freeze or guilt messages | The app should feel good to return to | Some players may want a freeze |
| Checkpoint every five animals, four of five to pass, unlimited tries | Brings back older facts and forgives mistakes | A player can retry until they pass |
| Missed questions go to Practice | Spends time on what you don't know yet | Not a full spaced-repetition schedule |
| Practice and replays give no XP | Stops people farming points, so XP means days learned | Less reward for extra effort |
| Answers shuffle every time | You learn the answer, not its position | None |
| Locked cards show only a shape and group | Builds curiosity | Search ignores locked animals so it can't spoil them |
| Field log with no map or location | Gets people outside without the cost and privacy risk of maps | It isn't really Pokemon Go |
| Sightings give a badge, not XP | The app can't verify them | Honest logging depends on the player |
| Badges are calculated, not stored | They can never disagree with your progress | Restoring an old backup can remove one |
| Progress is saved in the browser | Free, private and offline, with no account | Clearing the browser erases it, so there is a backup button |
| Turning the clock back earns nothing | Prevents double rewards | A wrong clock can block a lesson until the date catches up |
| A damaged save is set aside | A bug or bad edit doesn't destroy the only copy | Recovering it takes help |

## 4. Design decisions

| Decision | Why |
|---|---|
| Colors and fonts from your prototype | You already chose that look, so the app stays yours |
| Real photos of the animals (December 27, 2026), replacing drawings made in code | The drawings looked childish, and people should see the real animal. All are openly licensed, credited on the card, cropped to 3:2 and about 2 MB together, so they still work offline |
| One color per animal | Makes each card recognizable. A test checks that text on it stays readable |
| Locked animals show a lock, not a photo | Keeps the surprise without a distorted silhouette |
| One phone-width column | Most use will be on phones, and one layout is easier to maintain |
| Main button fixed at the bottom in lessons | Easy to reach with a thumb, and it never scrolls away |
| No tabs during a lesson | Keeps attention on one thing |
| Right and wrong use icons and words as well as color | Works for colorblind players |
| Large buttons, visible focus, screen reader labels | More people can use it |
| Follows the device's dark mode and reduced-motion settings | Respects choices people already made |
| Conservation status on every card | Connects each animal to the real world |
| Unchecked facts are labeled in the app | Readers deserve to know what has been verified |

## 5. Technical decisions

| Decision | Why |
|---|---|
| React with TypeScript | Widely used and good for a portfolio. TypeScript catches missing content before it runs |
| Plain CSS in one file | Nothing extra to learn or update |
| Small custom router and store | About 80 lines in total, so no added packages |
| Content separate from screens | Animals can be added without touching app code |
| Rules are plain functions | Easy to test, and reusable in a future Expo app |
| Offline file list written by the build | New versions replace old ones automatically |
| Relative file paths | The same build works at any address |

## 6. Tools used

**In the app**

| Tool | Version | Job |
|---|---|---|
| React and React DOM | 19.3.1 | Builds the screens |
| Figtree (Fontsource) | 6.0.0 | Text font |

**For building and testing**

| Tool | Version | Job |
|---|---|---|
| Node.js | 22.24.0 | Runs the tools |
| npm | 10.9.9 | Installs packages |
| TypeScript | 7.1.2 | Checks the code |
| Vite | 8.4.6 | Development server and build |
| React plugin for Vite | 6.4.0 | Connects React and Vite |
| Vitest | 5.1.2 | Runs the 71 tests |
| Type definitions for React, React DOM and Node | 19.3.4, 19.3.0, 26.6.12 | Help TypeScript |

**Used while making it, not included in the app**

| Tool | Job |
|---|---|
| Claude (Opus 5.6) | Code, writing and drawings |
| Web search | Checking facts for 18 species |
| Python and Playwright with Chromium | Automated playthroughs, screenshots and icons |
| Pillow | Combining screenshots for review |
| Bash and zip | Running commands and packaging |

**Set up for you:** GitHub Actions and GitHub Pages for publishing, and a VS Code recommendation for the Claude Code extension.

**Browser features:** localStorage, Service Worker, Web App Manifest, Clipboard and SVG.

## 7. What was tested

- **71 automated tests:** streaks across New Year and daylight saving, double rewards, checkpoints, shuffling, practice, damaged and older saves, badges, content completeness and text contrast.
- **Full playthrough of the built app:** 51 days in a row until all 50 animals were collected, then every card opened.
- **Other checks:** wrong answers, failed and passed checkpoints, search, field log, backup, a bad backup file, erase and restore, offline use, dark mode, and 320 and 375 pixel screens.

**Not tested:** a real iPhone or Android phone, Safari, Firefox, a screen reader, or the GitHub publishing step.

## 8. Known limits

- 32 of 50 species have facts written from general knowledge and not yet checked against sources.
- The other 18 were checked using extracts shown in search results, not by reading each page in full. Only their main claims were checked.
- Conservation statuses change. Each card links to a Red List search.
- Photos show one individual each and are not for identification. Their species names come from Wikimedia Commons.
- Progress doesn't move between devices by itself. Use the backup.
- Lessons are in English only.

## 9. Missions update

Decided December 26, 2026. The first mission is built and saved (December 27, 2026). The path and checkpoints come next.

| Decision | Why | Replaces |
|---|---|---|
| Missions are the main activity, daily animals the second | The goal is now to get people outside to notice behavior | One animal a day as the whole app |
| Missions sit beside the daily animals | Nobody loses content or progress | |
| Mission photos, with credit and license | People need to know what the real animal looks like outside | "Drawings, not photos." |
| One forgiven missed day a week, always shown | One busy day shouldn't end a habit, and an unexplained streak looks like a bug | "No streak freeze" |
| "Didn't see it" can still finish a mission | Wildlife doesn't appear on demand, so honesty must not cost progress | |
| Missions give no XP | The app can't verify a sighting, and points would reward tapping | |
| The save stays at version 1 and gains new fields with defaults | An older copy of the app would treat version 2 as damaged and start fresh | |
| The look follows the season on the device's date | Matches what is outside. Each season can be changed alone in `src/seasons.css` | One look all year |
| Seasons change on the first of the month, Northern Hemisphere | Simple, and right for the Mid-Atlantic region | |
| Snow, petals, seeds and leaves drift continuously | Rakan's choice. Only position is animated, to go easy on the battery, and reduced motion turns it off | |
| Lessons are idea cards: one idea each, main point first, swiped one at a time and listed on the animal's page | Easy to scan without dropping any information. `src/lib/ideas.ts` builds them from the existing lessons, and a test checks no words are lost | Three longer cards |
| A field guide look: serif titles, flat buttons, muted plates, calmer wording | The first look read as a children's game, and the app is for all ages | Bold rounded titles, raised buttons, bright cards |
| Titles use fonts already on the device | Suits the field guide look and downloads nothing. They vary slightly between phones | Bricolage Grotesque, now removed |
| Three Claude Code agents (plan, build, review) run one at a time, with checks that block finishing while tests fail | Catches mistakes without the much higher token cost of agent teams. Setup is in `.claude/` | |
| A fourth agent, `playtester`, taps through the built app with `.claude/tools/play.mjs` | It catches problems that code review misses. The tool drives the Edge browser already on the computer, so the app gains no package. Its opinions never replace trying the app with people | |
| `summary-writer` drafts Read more summaries and `fact-checker` checks drafts or lessons, both from saved pages only | The writer must quote its evidence, and the checker can't edit anything. `.claude/tools/check-summaries.mjs` confirms every quote is on a saved page, and `add-summaries.mjs` puts reviewed drafts into the app. The drafts in `.claude/summaries/drafts/` are the originals, so edit those and not `src/data/summaries/`. The saved pages stay on this computer and are not in Git |
| `market-researcher` studies similar apps from public web pages, and runs only when Rakan asks | It can't change files, links every finding, and keeps the app's name and personal details out of searches. Its findings don't replace trying the app with people |
| Mission days are stored apart from `lastDay` | `lastDay` also locks the daily animal, so sharing it would let a mission use up that day's animal | |
| A mission saves the current run and the finished result separately | Replaying a mission can't erase its finished card | |
| Once spotted, a mission stays spotted. There is no undo for a mistaken tap yet | A later walk without a sighting doesn't cancel an earlier one. Undo was left out to keep this step small | |
| "Try again later" goes to Today, which shows "Continue mission" | The player is heading outside, and Today is where they come back | "Try again later" returned to the find screen |
| A wrong mission answer shows the explanation and returns to the first lesson card, and the player can try again right away | Rakan's choice, December 28, 2026. A sighting is kept, and the lesson then leads straight back to the question. Older saves may hold a `missedOn` day, which is dropped when they load | The question stayed closed until the next day. With one mission, that left nothing to do |
| On Today, the mission leads with a question as its title, and the daily animal is a smaller second card. Only one of them has a filled button | Rakan's choice, December 28, 2026. Two equal "start" buttons competed, and going outside is the main idea. The photo credit for the small card is in the lesson and on the animal's page | Two full-size cards |
| The mission changes each day by date, going through the whole list before repeating | Rakan's choice, December 28, 2026. Working it out from the date needs no change to saved progress. Unfinished and "Still to spot" missions stay under "Earlier missions", so a new day never hides them | Finishing a mission unlocks the next |
| "Something's wrong" opens one safety screen, with steps only from Virginia's wildlife and health departments | Wrong advice could hurt someone. Handling steps on those pages are left out. A test fails when a page was last checked over a year ago | Advice written per mission |
| The mission stays in place, hidden, behind the safety screen | The player returns to the same card or explanation. The safety screen has its own address, so the phone's back button works | A pop-up |
| New missions have four lesson cards, and wrong answers that sound possible | From a playtest on December 28, 2026: the lesson felt long before the outdoor part, and the question was easy to guess | Five cards |
| A retry offers "Skip to the question" | Same playtest: rereading every card to retry felt repetitive | Rereading was required |
| The lesson doesn't remember its card after a reload | It would change saved progress to save about a minute of reading | Saving the card |
| Lesson cards ignore a second tap within 0.6 seconds, and a fast swipe stops at each card | A double-tap skipped a card without the player noticing | |
| The Tab key skips buttons on off-screen lesson cards | Focusing one dragged the deck past unread cards | |
| Each animal has a "Read more" deck: one card per topic (body, food, behavior, family life, home, threats, people), then a recap with its sources | Rakan's choice, December 28, 2026, inspired by Deepstash. It gives the depth the short lesson leaves out. A first version split topics over 10 cards, and he preferred one each. It gives no XP and saves nothing, because reading is its own reward and points would encourage tapping through | Lesson cards were the only reading |
| Summaries live in `src/data/summaries/`, in the same groups as `src/data/species/`. A new animal now needs a summary too | They stay separate from the lessons, and a test checks their length, topic order and sources | |
| Summaries are part of the main app file, not loaded when opened | An update deletes the old offline files, so an app left open could fail to load a separate summary file. The cost is a larger first download | |
| Changing cards scrolls the page back up if the new card's title would be out of view | After a long card, the next one could open partway down | |
| Every animal is open to read from the start, and search covers all of them. Finishing a lesson collects the animal | Rakan's choice, December 28, 2026. Curiosity should lead, so collecting is a reward and never a lock | Locked cards, and search that skipped them |
| Any new animal can be collected on any day, but only the first lesson each day earns XP and counts for the streak | Keen players can go as deep as they like, while XP still means days learned. No change to saved progress was needed | One new animal per day |
| Damaged mission data is repaired or dropped by itself | One bad mission must not cost the player the rest of the save | |
