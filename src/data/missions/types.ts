import type { Question } from '../../lib/types';

export interface Photo {
  src: string;
  alt: string;
  credit: string;
  license: string;
  licenseUrl: string;
  page: string; // where the photo came from
}
export interface Mission {
  id: string; // permanent: saved progress will depend on it
  animal: string;
  behavior: string;
  photo: Photo;
  lookForPhoto?: Photo; // shows the behavior itself
  ideas: { title: string; text: string }[]; // the two-minute lesson, one idea per card
  lookFor: string[];
  where: string;
  when: string;
  safety: string; // includes distance
  tips: string[]; // shown after "Didn't see it"
  question: Question; // must be answerable from the lesson alone
  sources: { title: string; url: string; checked: string }[];
  review: 'checked' | 'NEEDS REVIEW';
}
