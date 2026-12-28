# Next steps

## Build order for missions
Each step ends with tests, a build, a commit and a list of things to check on a phone. Stop for approval after each one.

- [x] 0. Safety: Git, updated docs, four bug fixes. The winter look was added too
- [x] 1. One full mission: photo, checked sources, find step and question
- [x] 2. Saved progress for missions, with a test that old saves still load
- [x] 3a. Safety screen on the squirrel mission, and a mission that changes each day
- [ ] 3b. Path: four more missions for Unit 1, then Unit 2. Waiting for tester feedback
- [ ] 4. Behavior collection
- [ ] 5. Checkpoint: scene quiz, field challenge and unlocking. Rename the old checkpoint "Animal quiz"
- [ ] 6. Streak: missions, lessons and reviews count, with rest days shown
- [ ] 7. Home and intro, then a phone and accessibility check

# Other work

Commit before each task. Paste one prompt at a time into Claude Code, in a fresh conversation.

## Check the animal facts
> Read CLAUDE.md and docs/CONTENT_REVIEW.md. Check the first five unchecked species. For each one, open reliable sources such as the IUCN Red List, museums, universities and published studies. Show me every claim that is wrong, unsupported or out of date before changing it. Then add the sources and update the review list.

Repeat until the list is done. Read the lessons yourself too.

## Try it with people
Give the link to three people. Don't explain anything. Note where they stop, what they tap by mistake, and whether they come back the next day. That is better evidence than any feature idea.

## Ideas for later
| Idea | Size | Worth knowing |
|---|---|---|
| Choose tomorrow's animal from three | Small | More choice may bring people back |
| Spaced review for missed questions | Medium | A good learning project for you, since it is mostly logic |
| Shareable animal card image | Medium | Could connect to your videos |
| Real animal sounds | Medium | Needs openly licensed recordings with credits |
| Accounts and syncing | Large | Adds cost, privacy duties and security work |
| App stores | Large | Apple charges $99 a year and Google $25 once. New personal Google accounts need 12 testers for 14 days |

## A way to make it more yours
Pick one feature and write it yourself, using Claude Code only for hints and review. `src/lib/questions.ts` is a good place to start: it is short, has tests, and doesn't touch the screens.
