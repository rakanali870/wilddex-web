# WildDex: instructions for Claude Code

The daily animals are built. Outdoor missions are being added in small steps, each needing Rakan's approval. Read `SPEC.md` for the product rules and `docs/DOCUMENTATION.md` for how the code is organized and why. `docs/NEXT_STEPS.md` has the build order. Do one task at a time.

## The person
Rakan is an electrical engineering student with introductory programming and limited Git experience. He wants to understand this project, so explain what you did and why in plain language. Give literal commands he can paste, never placeholders. Point out common mistakes before he hits them.

## Stack
React, TypeScript, Vite, Vitest, plain CSS, two self-hosted fonts. Progress is saved in localStorage. Hosted on GitHub Pages.

## Commands
- `npm run dev` starts the app
- `npm test` runs the tests
- `npm run build` checks types and builds

## Rules
1. Stay inside SPEC.md. If something seems missing, ask; don't add it.
2. XP, streak and checkpoint rules live only in `src/lib/progress.ts`. Screens call those functions and never repeat the math. A rule change needs a test.
3. Never change the saved progress format without converting old saves.
4. Never invent animal facts or sources. Open each source before adding it to `sources`. If you can't confirm a claim, remove it.
5. No new package unless the feature can't reasonably be built without it. Never use `--force` or `--legacy-peer-deps`.
6. Design for a 375 px wide phone first. Buttons are at least 44 px tall, work by keyboard, and never rely on color alone.
7. Never commit keys or passwords. This app needs none.
8. Before saying a task is done: run `npm test` and `npm run build`, then list what Rakan should check on his phone.
9. Record any new design decision, and why, in `docs/DOCUMENTATION.md`.
10. Commit after each working step with a short, clear message.

## Adding an animal
1. Add a `make({ ... })` entry to the right file in `src/data/species/`.
2. Add a drawing with the same id to `src/components/drawings.ts`.
3. Add the id to `order` in `src/data/animals.ts`.
4. Update the animal count in `src/lib/progress.test.ts`.
5. Never change or reuse an existing id. Saved collections depend on it.
