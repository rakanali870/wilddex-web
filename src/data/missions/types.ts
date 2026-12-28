import type { Photo, Question } from '../../lib/types';

export interface Mission {
  id: string; // permanent: saved progress will depend on it
  animal: string;
  behavior: string;
  asks: string; // the behavior as a question, used as the title on Today
  photo: Photo;
  lookForPhoto?: Photo; // shows the behavior itself
  ideas: { title: string; text: string }[]; // the two-minute lesson, one idea per card
  lookFor: string[];
  where: string;
  when: string;
  watch: string[]; // how to watch without disturbing the animal
  tooClose: string[]; // signs you're too close. Each finishes the sentence "You're too close if"
  tips: string[]; // shown after "Didn't see it"
  question: Question; // must be answerable from the lesson alone
  sources: { title: string; url: string; checked: string }[];
  review: 'checked' | 'NEEDS REVIEW';
}
