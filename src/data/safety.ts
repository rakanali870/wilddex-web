/** What to do when something goes wrong outside. Every step comes from the sources listed with it. */
export interface SafetyTopic {
  id: 'bite' | 'hurt' | 'baby' | 'strange';
  title: string;
  steps: string[]; // in the order to do them
  contacts: { name: string; phone?: string; hours?: string; url?: string }[];
  sources: { title: string; url: string; checked: string }[]; // dwr.virginia.gov or vdh.virginia.gov only
}

const checked = '2026-12-28';
const dwr = { title: 'Virginia Department of Wildlife Resources: Injured and orphaned wildlife', url: 'https://dwr.virginia.gov/wildlife/injured/', checked };
const rehabilitators = { title: 'Virginia Department of Wildlife Resources: Permitted wildlife rehabilitators', url: 'https://dwr.virginia.gov/wildlife/injured/rehabilitators/', checked };
const bites = { title: 'Virginia Department of Health: Animal bite', url: 'https://www.vdh.virginia.gov/animal-contact-human-health/animal-bite/', checked };
const rabies = { title: 'Virginia Department of Health: Rabies', url: 'https://www.vdh.virginia.gov/epidemiology/epidemiology-fact-sheets/rabies/', checked };

const wildlifeHelp = [
  { name: 'Virginia wildlife helpline', phone: '1-855-571-9003', hours: 'Monday to Friday, 8:00 AM to 4:30 PM' },
  { name: 'Map of permitted wildlife rehabilitators', hours: 'Call them in the daytime only.', url: rehabilitators.url },
];

/** Bites come first, because they are the most urgent. */
export const safetyTopics: SafetyTopic[] = [
  {
    id: 'bite', title: 'I was bitten',
    steps: [
      'Wash the wound right away with soap and lots of water.',
      'Contact a doctor immediately and explain how you got the bite.',
      'Report the bite to your local animal control, local health department or police.',
      'Don’t try to pick the animal up.',
    ],
    contacts: [{ name: 'Find your local health department', url: 'https://www.vdh.virginia.gov/health-department-locator/' }],
    sources: [bites, rabies],
  },
  {
    id: 'hurt', title: 'It looks hurt',
    steps: [
      'Leave it alone. A sick or injured adult mammal is frightened or in pain, and can bite severely.',
      'Watch from a distance. Sometimes a dazed animal is only stunned for a short time.',
      'If it is injured, call the wildlife helpline or a permitted wildlife rehabilitator.',
    ],
    contacts: wildlifeHelp, sources: [dwr, rehabilitators],
  },
  {
    id: 'baby', title: 'A baby is alone',
    steps: [
      'Leave it where it is. Wild parents often leave their young alone for a long time while they look for food.',
      'Back away. A parent may be close by, waiting for you to leave.',
      'If it is injured or truly orphaned, call the wildlife helpline or a permitted wildlife rehabilitator.',
    ],
    contacts: wildlifeHelp, sources: [dwr, rehabilitators],
  },
  {
    id: 'strange', title: 'It’s acting strangely',
    steps: [
      'Don’t go near it, even if it seems friendly. An animal with rabies sometimes acts tame.',
      'Report it to your local animal control.',
    ],
    contacts: [], sources: [rabies],
  },
];
