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
- "Didn't see it" shows tips, then offers "Try again later" or "Answer and continue."
- "Answer and continue" asks a question that can be answered from the lesson, never one about what the player saw. The mission counts as finished and its card says "Still to spot."
- A "Still to spot" card can be updated later without redoing the lesson.

### 2. Saved progress
Saved on the device. Reset asks first.
- A mission remembers its step, whether the animal was seen, and the answer.
- "Try again later" goes to Today, which then shows "Continue mission."
- Once spotted, a mission stays spotted, even if a replay ends in "Didn't see it." There is no undo yet.

### 3. Path
Two units of five missions each. Finishing a mission unlocks the next.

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
The next mission comes first, then streak and progress. New users get a short intro. Phone-friendly, readable and accessible.

### 8. Seasonal look
- The app's colors and decoration follow the season on the device's date: winter is December to February, spring March to May, summer June to August, fall September to November.
- Each season has its own palette and scenery: pines and snow, cherry trees and petals, meadow and seeds, Blue Ridge ridgelines and leaves.
- The drifting is continuous, behind all content.
- Decoration stays close to the background color, never blocks taps, follows dark mode, and stops moving when the device asks for reduced motion.

## Already built: keep working
These came from the first version. Fix bugs in them, but don't extend them during V1.

- **Daily animals:** 50 animals, one new one a day, short idea cards and three questions. They become the second activity on Home, after missions.
- **Animal quiz:** the old checkpoint, to be renamed. Five questions after every five animals, four correct to pass, 50 XP, unlimited retries.
- **XP and levels:** 10 XP per correct answer, 20 per animal lesson, 10 bonus when the streak is 2 or more, 100 XP per level. Missions give no XP in V1.
- **Also kept:** practice, badges, field log, backup and restore, offline use, dark mode.

## V2: don't build yet, but don't block it
Missed-question review for missions, animal sounds, field notes on missions, filters by season, time or habitat, indoor missions, weekly quests, and any extension of badges, XP, levels, backup, offline use or dark mode.

## Later: recorded only
Adaptive lessons, user photos, maps, location missions, friends, group challenges, leaderboards, accounts, syncing, reminders.

## Never add
AI photo ID, AR, ads, paid streak repairs, or exact locations of nests or sensitive species.

## Rules
- Reward noticing, not tapping.
- Keep mission content in data files, separate from the code.
- Never invent animal facts, sources or photo credits. Mark anything unverified "NEEDS REVIEW" and list it in `docs/CONTENT_REVIEW.md`.
- Never lose existing species content or saved progress.

The reasons behind these choices are in `docs/DOCUMENTATION.md`.
