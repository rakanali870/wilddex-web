export type Topic = 'body' | 'food' | 'behavior' | 'family' | 'home' | 'threats' | 'people';

/** The name shown on the card. Cards follow this order. */
export const topicName: Record<Topic, string> = {
  body: 'Body', food: 'Food', behavior: 'Behavior', family: 'Family life', home: 'Home', threats: 'Threats', people: 'People',
};

export interface Source { title: string; url: string; checked: string } // the day it was opened, YYYY-MM-DD

/** The "Read more" deck for one animal. The rules for its length are in summaries.test.ts. */
export interface Summary {
  cards: { topic: Topic; title: string; text: string }[];
  recap: string[];
  sources: Source[];
  review: 'checked' | 'NEEDS REVIEW';
}
