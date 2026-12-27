---
paths:
  - "src/data/**"
  - "docs/CONTENT_REVIEW.md"
---
# Content rules

Never invent facts, sources or photo credits. Open every source before listing it. Remove claims you can't confirm, or mark them "NEEDS REVIEW" and list them in `docs/CONTENT_REVIEW.md`.

**Adding an animal**
1. Add a `make({ ... })` entry to the right file in `src/data/species/`.
2. Add a photo named `<id>.webp` (750 by 500) to `src/data/photos/`, with its credit and alt text in `index.ts`. Use only CC0, CC BY, CC BY-SA or public domain, and check the species on the source page.
3. Add the id to `order` in `src/data/animals.ts`.
4. Update the animal count in `src/lib/progress.test.ts`.
5. Never change or reuse an existing id. Saved collections depend on it.

**Adding a mission:** follow `src/data/missions/types.ts`, and never change an existing id. The question must be answerable from the lesson alone. Never give exact locations of nests or sensitive species.
