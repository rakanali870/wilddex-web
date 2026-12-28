# WildDex spec

Updated December 27, 2026. This replaces the "one animal a day" spec, which is kept in the first Git commit.

**Status:** the daily animals are built. The first outdoor mission is built and saved. The build order is in `docs/NEXT_STEPS.md`.

## Goal
Teach curious beginners one animal behavior at a time, then send them outside to spot it.

**Loop:** Learn, Find, Answer, Unlock.

**Audience:** teens and adults as much as families. Family-friendly, but not marketed to children under 13.

**Tone:** a modern field guide, not a children's game. Plain wording, quiet controls and accurate pictures.

**Region:** Northern Virginia and the Mid-Atlantic. Start with common animals that are active in winter.

**Form:** a web app that installs to a phone's home screen. No accounts, server, ads, tracking, paid services or API keys. Running costs stay at $0.

## V1: build now

### 1. Mission
- A two-minute lesson with a photo, alt text and source.
- What to look for, where and when, plus a safety and distance note.
- Two buttons: "I saw it" and "Didn't see it."
- One question, with an explanation after every answer.
- A right answer finishes the mission. A wrong answer shows the explanation, then returns to the first lesson card. The player can try again right away by rereading the cards or tapping "Skip to the question," and a sighting is kept.
- "Didn't see it" shows tips, then offers "Try again later" or "Answer and continue."
- "Answer and continue" asks a question that can be answered from the lesson, never one about what the player saw. After a right answer, the mission counts as finished and its card says "Still to spot."
- A "Still to spot" card can be updated later without redoing the lesson.

### 2. Saved progress
Saved on the device. Reset asks first.
- A mission remembers its step, whether the animal was seen, and the answer. The answer is saved on "Check," so reloading can't undo it.
- "Try again later" goes to Today, which then shows "Continue mission."
- Once spotted, a mission stays spotted, even if a replay ends in "Didn't see it." There is no undo yet.

### 3. Path
Two units of five missions each, and every mission has a different animal.
- The mission on Today changes each day at midnight on the device. The app goes through the whole list before repeating.
- Missions no longer unlock one after another. What the checkpoint (section 5) unlocks must be decided before it is built.
- Unfinished missions and "Still to spot" cards stay on Today under "Earlier missions."
- Unit 1 is complete: gray squirrel, downy woodpecker, Canada goose, white-tailed deer and Carolina chickadee.

### 4. Behavior collection
Each finished mission fills in one card.

### 5. Checkpoint
- After every five missions: a short mixed quiz using scenes ("What is this animal doing, and why?") plus one field challenge.
- Passing the quiz and attempting the challenge unlocks the next unit.
- Not seeing the animal never blocks progress. Retries are unlimited.

### 6. Streak
- One lesson, review or mission per day counts, including "Didn't see it."
- A day is the device's local calendar day.
- Weeks start on Monday. One missed day per week is forgiven, called a rest day.
- A rest day keeps the streak but doesn't add to it. Missing Sunday and Monday forgives both, because they are in different weeks.
- The app shows when a rest day was used, so the streak doesn't look like a bug.

### 7. Home
Today's mission comes first, titled with a question about the behavior, such as "How does a squirrel find buried food?" The daily animal is a smaller second card, then streak and progress. Once the mission is finished, the daily animal's button becomes the main one. New users get a short intro. Phone-friendly, readable and accessible.

### 8. Seasonal look
- The app's colors and decoration follow the season on the device's date: winter is December to February, spring March to May, summer June to August, fall September to November.
- Each season has its own palette and scenery: pines and snow, cherry trees and petals, meadow and seeds, Blue Ridge ridgelines and leaves.
- The drifting is continuous, behind all content.
- Decoration stays close to the background color, never blocks taps, follows dark mode, and stops moving when the device asks for reduced motion.

### 9. Safety
**Status: approved and built December 28, 2026, on the squirrel mission.** Anything marked NEEDS REVIEW stays out of the app, which shows only what the official source supports.

- Every mission says how to watch without disturbing the animal, and lists signs you're too close.
- Every mission has a "Something's wrong" button on all of its steps. It opens one shared safety screen, which works offline and never changes the mission's progress.
- The screen has four choices: "It looks hurt," "A baby is alone," "It's acting strangely" and "I was bitten."
- **Bites come first on the screen.** Their steps always start with washing the wound with soap and water, then contacting a doctor.
- Safety steps come only from the Virginia Department of Wildlife Resources (DWR) and the Virginia Department of Health (VDH). Each topic shows its links and a "last checked" date.
- The app never diagnoses, and never tells anyone to catch, pick up, move or feed an animal. Some official pages do describe handling. The app leaves those steps out and sends people to a permitted wildlife rehabilitator or animal control.
- A topic not checked in the last 12 months fails a test, so old phone numbers can't go unnoticed.

**Data format:** `src/data/safety.ts` holds the four topics. Each mission has `watch` (how to watch without disturbing the animal) and `tooClose` (signs you're too close), which replaced `safety`. Neither has a review mark, because unsupported lines stay out of the app.

**What the official pages say so far** (opened again December 28, 2026):

| Topic | Supported guidance | Source |
|---|---|---|
| Bitten | Wash right away with soap and water, and get medical care. Then report it to animal control, the local health department or police | [VDH animal bites](https://www.vdh.virginia.gov/animal-contact-human-health/animal-bite/) |
| Hurt | Call the DWR wildlife helpline, 1-855-571-9003, Monday to Friday, 8:00 to 4:30. Never try to capture a sick or injured adult mammal | [DWR injured wildlife](https://dwr.virginia.gov/wildlife/injured/) |
| Baby alone | Most don't need rescuing. A parent may be waiting for you to leave, so back away. If it still seems alone, call the helpline | [DWR injured wildlife](https://dwr.virginia.gov/wildlife/injured/) |
| Acting strangely | Don't approach, even if it seems tame. Report it to animal control | [VDH rabies](https://www.vdh.virginia.gov/epidemiology/epidemiology-fact-sheets/rabies/) |

**NEEDS REVIEW (not in the app):**
- **Scratches:** the VDH pages opened mention only bites.
- **Emergencies:** the pages opened don't mention 911 or an after-hours number. For a closed helpline, the app links DWR's map of permitted rehabilitators, who take calls in the daytime.
- **Distance:** the only number found is 50 yards, for watching a fawn or rabbit. It isn't a general rule.

### 10. Auto location
**Status: postponed by Rakan on December 28, 2026. Don't build it.** If it is ever built, this replaces any earlier "No GPS" rule, including version 1.0's "never asks for or stores location."

It needs the region picker and default path from local missions, which this spec doesn't describe yet.

**Turning it on**
- It is optional and off by default. The "Use my location" button sits beside the region picker.
- The first tap shows an explanation inside the app. Only "Continue" opens the browser's permission request. The app never asks on page load before the player has opted in.
- Proposed wording: "WildDex can use your rough location to pick your region. It works out the region on this device, saves only the region, and then forgets the location. Your browser or phone may use its own location service to find you."

**Finding the region**
- Ask the browser once per check, with high accuracy off and a 10-second limit. Never track continuously.
- Compare the position with a boundary file that ships with the app. WildDex contacts no outside service and works out the region offline.
- Save only the region, then discard the coordinates. Never save, log, send or show them, and never put them in an address, an error message or a backup.
- If the browser's stated accuracy reaches across a border, name the possible regions and let the player choose.

**After opting in**
- Check again each time the app opens. The app stays usable while it checks.
- If the region changed, ask first: "You seem to be in Maryland. Switch from Virginia?" with "Switch" and "Keep Virginia."
- After "Keep," don't ask about that same region again until a check finds a different one.
- Switching affects only missions not yet started. A mission in progress stays as it is, and no progress is ever lost.
- "Turn off auto location" sits in the same place as the button. It stops all checks and keeps the current region.
- Choosing a region by hand turns auto location off. The hand-picked region wins until the player turns auto location back on.

**When it doesn't work:** keep the last region. If there is none, offer the picker, and use the default path if the player skips it.

| What happened | What the player reads |
|---|---|
| Permission denied | "Location is blocked, so your region hasn't changed. You can pick one yourself, or allow location in your browser settings." |
| Timeout, or no position available | "We couldn't find your location this time, so your region hasn't changed. Try again, or pick one yourself." |
| Region has no data | "WildDex has no local missions for this area yet, so your region hasn't changed. You can pick a region yourself." |

With no saved region, "so your region hasn't changed" becomes "so you're on the default path for now."

**Saved data:** the region, whether it was picked by hand or by location, whether auto location is on, and the last region the player declined. These stay apart from progress and out of backups. Erasing progress clears them too.

**Proposed regions:** Virginia, Washington D.C., Maryland, Delaware, Pennsylvania, New Jersey, New York and West Virginia. Anywhere else counts as a region with no data.

**Proposed boundary file**
- **Source:** U.S. Census Bureau, [2025 state boundaries, 1:5,000,000](https://www2.census.gov/geo/tiger/GENZ2025/shp/cb_2025_us_state_5m.zip).
- **License:** its metadata says it is free to use in a product, and that the Census Bureau must be acknowledged as the source. The app shows that credit beside the region setting.
- **Limits:** the metadata says it is for display at small scales, not for finding addresses or precise boundaries. That is why the app always asks before switching.
- **Size:** about 209 KB, or 50 KB compressed, once cut down to these eight areas and rounded to about 100 meters. The original download is 1.1 MB. It loads only when a check runs, and is saved for offline use.

**Test mode:** part of the existing test tools (`?dev=1`). A tester can enter fake coordinates or simulate denied permission, a timeout, a border crossing and an unsupported region. A fake position goes through the same code as a real one, is labeled as a test, and is never saved. Each simulation has an automated test. More tests cover:
- No location request before opting in.
- No coordinates in saved data, backups, logs or web requests.
- "Keep" and "Switch," with a mission in progress and progress left unchanged.
- Turning it off, and a hand-picked region winning.
- A position whose accuracy reaches across a border.

When this is built, the field log's line "WildDex never asks for your location" must change, because it would no longer be true.

## After the 10 missions work: Helper
**Status: proposed December 27, 2026. Not approved or built.**

A chat-style guide where people tap choices. There is no typing, AI, API key or internet use.

- **Two paths:** "Why is it doing that?" and "Why can't I find it?"
- Answers say "likely reasons," never certainty, and show their sources.
- If nothing matches, it says: "I don't have an answer for that." Every list of choices includes "None of these."
- Any choice about danger, injury or illness opens the safety screen instead of giving an answer.
- Conversations aren't saved.

**Proposed data format** (`src/data/helper/`, one file per path, separate from the code):

```ts
interface Step { id: string; ask: string; choices: Choice[] } // the app adds "None of these"
type Choice = { label: string } & (
  | { next: string }   // another Step
  | { answer: string } // an Answer
  | { safety: SafetyTopic['id'] } // opens the safety screen
);
interface Answer {
  id: string;
  reasons: string[]; // shown under "Likely reasons"
  tryNext?: string;
  mission?: string;  // a mission that teaches this
  sources: Source[]; // at least one
  review: Review;
}
```

Tests would check that every choice leads somewhere, there are no loops, every answer has a source, and nothing marked NEEDS REVIEW is shown as fact.

## Where these fit in the build order
| Step | Work |
|---|---|
| 0 to 2 | Done |
| **3a (new)** | Safety screen, "Something's wrong" button and new mission fields, starting with the squirrel mission |
| 3b | Path: units 1 and 2. All ten missions are written with the safety fields from the start |
| 4 to 7 | Collection, checkpoint, streak, then home and intro, as before |
| **8 (new)** | Helper, after all ten missions work |

Safety comes before the other nine missions so none of them has to be rewritten. `docs/NEXT_STEPS.md` matches this order.

## Already built: keep working
These came from the first version. Fix bugs in them, but don't extend them during V1.

- **Daily animals:** 50 animals with photos, one suggested a day, short idea cards and three questions. They become the second activity on Home, after missions.
  - Every animal can be read at any time, with nothing to unlock (Rakan's choice, December 28, 2026). Animals has search and filters for all of them.
  - Finishing any animal's lesson collects it, as many a day as the player likes. Only the first lesson each day earns XP and counts for the streak.
  - Each animal also has a Read more summary. It gives no XP and saves nothing.
- **Animal quiz:** the old checkpoint, to be renamed. Five questions after every five animals, four correct to pass, 50 XP, unlimited retries.
- **XP and levels:** 10 XP per correct answer, 20 per animal lesson, 10 bonus when the streak is 2 or more, 100 XP per level. Missions give no XP in V1.
- **Also kept:** practice, badges, field log, backup and restore, offline use, dark mode.

## V2: don't build yet, but don't block it
Missed-question review for missions, animal sounds, field notes on missions, filters by season, time or habitat, indoor missions, weekly quests, and any extension of badges, XP, levels, backup, offline use or dark mode.

## Later: recorded only
Adaptive lessons, user photos, maps, location missions (section 10 only picks a region), friends, group challenges, leaderboards, accounts, syncing, reminders.

## Never add
AI photo ID, AR, ads, paid streak repairs, or exact locations of nests or sensitive species.

## Rules
- Reward noticing, not tapping.
- Keep mission content in data files, separate from the code.
- Never invent animal facts, sources or photo credits. Mark anything unverified "NEEDS REVIEW" and list it in `docs/CONTENT_REVIEW.md`.
- Never lose existing species content or saved progress.

The reasons behind these choices are in `docs/DOCUMENTATION.md`.
