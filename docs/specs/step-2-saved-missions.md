# Step 2 spec: saved progress for missions

**Status: waiting for Rakan's review. Nothing here is built.** Written by `architect-designer` on December 26, 2026.

## Goal
A mission survives a page reload, remembers whether the animal was seen and the answer, and can move from "Still to spot" to "Spotted."

**Out of scope:** XP, `streak`, `lastDay`, `days`, mission dates, path, collection, checkpoints, home redesign, field notes, and remembering which lesson card was open.

## Questions for Rakan
1. **"Try again later":** go to Today (recommended), or keep returning to the find screen?
2. **Replays:** once spotted, does a mission stay spotted even if a replay ends with "Didn't see it"? Recommended: yes.
3. **Mistaken taps:** "I saw it" can't be undone except by erasing everything. Accept that for now (recommended), or add an undo?

## Saved data
`version` stays 1. One new field, `missions`, starts as `{}`:

```ts
missions: Record<string, { // the key is the mission id
  run: { step: 'learn' | 'find' | 'tips' | 'answer'; seen: boolean } | null; // where the player is now
  result: { spotted: boolean; choice: string; right: boolean } | null;       // the finished card
}>
```

- `run` and `result` are separate, so a replay can't erase a finished card. Quiz and challenge results can be new fields later.
- Damaged mission data never rejects the whole save. A `missions` that isn't an object becomes `{}`. A bad `run` or `result` becomes null, and a record with neither is dropped. `result` needs a true or false `spotted`; `choice` defaults to `''` and `right` to false.
- Ids of removed missions stay in the save, and screens ignore them.
- Two tabs: the existing storage listener reloads progress, and the mission screen follows it. A late "Finish" in the old tab does nothing.
- **Limit:** a tab still running the old app version would drop `missions` when it saves. Close old tabs after updating.

## Files
- `src/lib/progress.ts`: the types, and functions that return the same object when nothing changes.
  - `setMissionRun(p, id, run)` moves the player.
  - `finishMission(p, id, choice, right)` works only at the `answer` step. It keeps an earlier "spotted," stores the latest answer and clears the run.
  - `markSpotted(p, id)` works only on a finished mission that is still to spot.
- `src/lib/storage.ts`: `parseProgress` reads and repairs `missions`. Without this it would be silently dropped. Replace `any` with `unknown` here too.
- `src/components/Quiz.tsx`: add `picked: string` to `Result`.
- `src/screens/Mission.tsx`: read the step from the save instead of local state. Remove the "aren't saved" note.
- `src/screens/Today.tsx`: the mission panel states below.
- `src/screens/ProgressScreen.tsx`: the restore and erase questions also count finished missions.
- Tests and docs: `progress.test.ts`, `SPEC.md`, `docs/NEXT_STEPS.md`, `docs/DOCUMENTATION.md`.

## Screens
- **Today, new:** "Start mission."
- **Today, in progress:** "Continue mission" and "Pick up where you left off."
- **Today, finished:** "Spotted" or "Still to spot," with "View mission."
- **Lesson:** nothing is saved until "Go find it." A reload before that starts at card 1.
- **Find, tips and answer:** a reload returns to the same step. The answer is saved on "Finish."
- **Done:** the card plus "Do the mission again," which keeps the result.
- **Done, still to spot:** an "I saw it now" button inside the card, away from where "Finish" was, so a double-tap can't hit it.

## Tests
- A hand-written old save loads with every value unchanged and `missions: {}`.
- A save with a run and a result survives saving and loading.
- Damaged mission values are repaired, and the rest of the save is intact.
- `finishMission` leaves `xp`, `streak`, `lastDay` and `days` alone, and does nothing the second time.
- A replay ending in "Didn't see it" stays spotted.
- `markSpotted` changes only a mission that is still to spot.
- A new or erased save has no missions.

## Checks that must pass
1. "Go find it," then reload: still on the find step.
2. "Didn't see it," "Try again later": Today shows "Continue mission," which opens find.
3. "Didn't see it," "Answer and continue," reload, answer, "Finish": "Still to spot," with XP and streak unchanged.
4. "View mission," "I saw it now," reload: "Spotted."
5. "Do the mission again," ending in "Didn't see it": still "Spotted."
6. Two tabs on the mission, finish in one: the other shows the finished card.
7. Copy a backup, erase, restore: the mission status returns.
8. An old save: XP and animals unchanged, and the mission says "Start mission."
9. Today's animal lesson is still available after finishing a mission.
10. No sideways scrolling at 375 or 320 px, and every new button works by keyboard.
