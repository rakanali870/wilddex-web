export type Iucn = 'LC' | 'NT' | 'VU' | 'EN' | 'CR' | 'NE';
export type Group = 'Mammal' | 'Bird' | 'Reptile' | 'Amphibian' | 'Fish' | 'Invertebrate';

export interface Lesson {
  title: string;
  body: string;
  reveal?: { question: string; answer: string; big?: string };
}
export interface Question {
  prompt: string;
  correct: string;
  wrong: [string, string, string]; // the app shuffles answers each time
  explanation: string;
}
export interface Animal {
  id: string;
  name: string;
  latin: string;
  iucn: Iucn;
  group: Group;
  habitat: string;
  range: string;
  size: string;
  colors: [string, string]; // card background; white text must stay readable on both
  nearby?: true; // can be found in the eastern United States
  lessons: [Lesson, Lesson, Lesson];
  quiz: [Question, Question, Question];
  sources: string[]; // pages used to check key facts; empty means still a draft
}
export interface Photo {
  src: string;
  alt: string;
  credit: string;
  license: string;
  licenseUrl: string;
  page: string; // where the photo came from
  note?: string; // shown with the credit when the picture needs explaining
}
