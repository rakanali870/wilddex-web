# WildDex: instructions for Claude Code

The daily animals are built. Outdoor missions are being added in small steps, each needing Rakan's approval. Read `SPEC.md` for the product rules and `docs/DOCUMENTATION.md` for how the code is organized and why. `docs/NEXT_STEPS.md` has the build order. Do one task at a time.

## The person
Rakan is an electrical engineering student with introductory programming and limited Git experience. He wants to understand this project, so explain what you did and why in plain language. Give literal commands he can paste, never placeholders. Point out common mistakes before he hits them.

## Stack
React, TypeScript, Vite, Vitest, plain CSS, one self-hosted font. Progress is saved in localStorage. Hosted on GitHub Pages.

## Commands
- `npm run dev` starts the app
- `npm test` runs the tests
- `npm run build` checks types and builds

## Rules
1. Stay inside SPEC.md. If something seems missing, ask; don't add it.
2. XP, streak and checkpoint rules live only in `src/lib/progress.ts`. Screens call those functions and never repeat the math. A rule change needs a test.
3. Never change the saved progress format without converting old saves.
4. Never invent animal facts or sources. See `.claude/rules/content.md`.
5. No new package unless the feature can't reasonably be built without it. Never use `--force` or `--legacy-peer-deps`.
6. Follow `.claude/rules/design.md` for anything on screen.
7. Never commit keys or passwords. This app needs none.
8. Hooks check types after edits, and tests, types and the build before finishing. Never bypass them. When done, list what Rakan should check on his phone.
9. Record any new design decision, and why, in `docs/DOCUMENTATION.md`.
10. Commit after each working step with a short, clear message.

## Agents
Agents cost extra tokens: one run of `summary-writer` or `fact-checker` used about 70,000 to 126,000. Work directly unless the job fits a line below.
- **Small change:** no agent. Run the tests and check it yourself.
- **Approved step that touches several files:** `architect-designer` writes the spec, and its questions go to Rakan before `builder` starts. `reviewer` then checks the result. Send confirmed defects back to `builder` for two rounds at most, then report what is left.
- **`reviewer` alone:** a direct change to saved progress, dates or streaks.
- **`playtester`:** when Rakan asks, or after a finished step that changes screens. Its opinions are for Rakan to decide on, not defects to fix.
- **`summary-writer`:** only when Rakan adds animals or asks for a rewrite. Up to five animals a run.
- **`fact-checker`:** on new summary drafts, or before changing lesson facts. Up to five animals a run.
- **`market-researcher`:** only when Rakan asks.

Run them one at a time. Tell Rakan the tokens used after each run, and ask first if a job needs more than two runs of the same agent. The main session commits, and Rakan approves each step.
