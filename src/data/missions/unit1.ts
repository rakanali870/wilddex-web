import digging from './photos/squirrel-digging.jpg';
import leaves from './photos/squirrel-leaves.jpg';
import type { Mission } from './types';

const ccBy2 = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' };

// Unit 1: common animals that are active in a Northern Virginia winter.
export const unit1: Mission[] = [
  {
    id: 'squirrel-buried-food', animal: 'Eastern Gray Squirrel', behavior: 'Finding buried food',
    asks: 'How does a squirrel find buried food?',
    photo: {
      ...ccBy2, src: leaves, credit: 'Judy Gallagher',
      alt: 'A gray squirrel standing among dry brown leaves on the ground, its bushy tail raised behind it.',
      page: 'https://commons.wikimedia.org/wiki/File:Eastern_Grey_Squirrel_-_Sciurus_carolinensis,_Veteran%27s_Memorial_Park,_Woodbridge,_Virginia_(39058599744).jpg',
    },
    lookForPhoto: {
      ...ccBy2, src: digging, credit: 'Son of Groucho',
      alt: 'A gray squirrel seen from above, head down and digging in dark soil, with its tail stretched out behind.',
      page: 'https://commons.wikimedia.org/wiki/File:Sciurus_carolinensis_-near_St_Pauls_Cathedral,_London,_England-8.jpg',
    },
    ideas: [
      { title: 'Thousands of hiding places', text: 'A gray squirrel doesn’t rely on one big pantry. It splits its food among many small hiding places, a strategy called scatter hoarding. A single squirrel can bury up to 3,000 nuts in a season.' },
      { title: 'Why winter is the time to watch', text: 'Gray squirrels don’t hibernate, so they have to eat all winter. Food gets scarce in the cold months, and that is when the nuts they buried in fall pay off.' },
      { title: 'A map in its head', text: 'Memory does much of the work. In one experiment, gray squirrels remembered up to 24 hiding places for up to two months.' },
      { title: 'Then the nose takes over', text: 'Close to the spot, a squirrel looks for disturbed soil and sniffs before it digs. Smell can even lead it to a nut under snow. Several studies suggest memory matters more, but both help.' },
      { title: 'Tricks and forgotten nuts', text: 'Some squirrels fake it: they dig as if to bury a nut but leave nothing behind, which helps protect the real stash. Acorns that are never collected can sprout and become new oak trees.' },
    ],
    lookFor: [
      'A squirrel on the ground that stops to sniff or study one spot',
      'Digging in soil, leaves or snow',
      'Small open holes. A squirrel doesn’t bother to fill one in after taking the nut.',
    ],
    where: 'Yards, parks and woods with mature trees, especially oaks.',
    when: 'In daylight. In winter, activity peaks two to four hours before sunset.',
    watch: [
      'Give it room to move, and watch with binoculars or a zoom lens.',
      'If it comes toward you, move back.',
      'Don’t feed or touch it, and follow any distance rules posted in the park.',
    ],
    tooClose: ['It reacts to you', 'You could take a selfie with it'],
    tips: [
      'Go out two to four hours before sunset, when they are busiest in winter.',
      'Pick a spot near a mature oak and stand still for five minutes.',
      'Search the lawn for small open holes. They are signs that a squirrel has been digging, even if it has gone.',
      'Watching from a window counts.',
    ],
    question: {
      prompt: 'In January, a gray squirrel crosses a lawn, stops, sniffs the ground and digs up an acorn. What most likely led it there?',
      correct: 'Memory of the spot, with help from smell',
      wrong: ['One big pantry it uses for everything', 'The sound of the acorn underground', 'It had just woken from hibernation'],
      explanation: 'Gray squirrels can remember many hiding places for weeks. Smell helps them find the exact spot.',
    },
    sources: [
      { title: 'Scientific American: Do squirrels remember where they buried their nuts?', url: 'https://www.scientificamerican.com/article/do-squirrels-remember-where-they-buried-their-nuts', checked: '2026-12-26' },
      { title: 'Animal Diversity Web, University of Michigan: Sciurus carolinensis', url: 'https://animaldiversity.org/accounts/Sciurus_carolinensis/', checked: '2026-12-26' },
      { title: 'Maryland Department of Natural Resources: Squirrels', url: 'https://dnr.maryland.gov/wildlife/Pages/plants_wildlife/Squirrels.aspx', checked: '2026-12-26' },
      { title: 'Northern Woodlands: Nuts for acorns', url: 'https://northernwoodlands.org/outside_story/article/nuts-for-acorns', checked: '2026-12-26' },
      { title: 'Discover Wildlife: How squirrels find their nuts', url: 'https://www.discoverwildlife.com/mammals/how-squirrels-find-their-nuts', checked: '2026-12-26' },
      { title: 'Natural Resources Council of Maine: Gray squirrel', url: 'https://www.nrcm.org/nrcm-creature-feature/gray-squirrel/', checked: '2026-12-26' },
      { title: 'Wikipedia: Eastern gray squirrel', url: 'https://en.wikipedia.org/wiki/Eastern_gray_squirrel', checked: '2026-12-26' },
      { title: 'National Park Service: 7 ways to safely watch wildlife', url: 'https://www.nps.gov/subjects/watchingwildlife/7ways.htm', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
];
