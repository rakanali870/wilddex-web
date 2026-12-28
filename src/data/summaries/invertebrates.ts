import type { Summary } from './types';

export const invertebrates: Record<string, Summary> = {
  'mimic-octopus': {
    cards: [
      { topic: 'body', title: 'A slender body with changeable skin', text: 'The mimic octopus is small, reaching about 60 cm including its arms, which are at their widest about as thick as a pencil. A small horn sticks out from each eye. Its natural color is light brown, but it often shows bold white and brown stripes to scare predators. Reflective skin helps it blend in, although it is colorblind.' },
      { topic: 'food', title: 'Gliding, reaching and grabbing for prey', text: 'This meat eater pushes out a jet of water through a tube called a siphon to glide over the sand in search of food. Its slender arms reach into holes in sand and cracks in coral, where suction cups grab small crustaceans, such as crabs. It also eats small fish and worms, and sometimes stalks fish.' },
      { topic: 'behavior', title: 'Disguises that may fit the moment', text: 'It can switch between up to 18 animal disguises by changing color, shape and behavior. To look like a jellyfish, it puffs up its mantle, the main body, and trails its arms. It may choose a disguise to suit the situation: one bothered by damselfish copied a sea snake that eats them. Mimicry can also help it approach wary prey.' },
      { topic: 'family', title: 'Parents die after mating and egg laying', text: 'During mating, the male holds the female and uses a special arm to place a packet of sperm inside her mantle. She keeps it for a few months. When she lays her eggs, the stored sperm fertilizes them on their way out. The male dies a few months after mating, and the female dies shortly after laying.' },
      { topic: 'home', title: 'Shallow sand and mud in warm seas', text: 'Mimic octopuses live in the Indo-Pacific, from the Red Sea to New Caledonia, with most recorded sightings in Indonesia. They mainly use sand or silt, which is very fine mud, in water less than 15 m deep. Unlike many octopuses that favor reefs, they prefer river mouths and estuaries. At night they hide in a burrow.' },
      { topic: 'people', title: 'What researchers have noticed so far', text: 'Scientists first found this octopus in 1998, off the Indonesian island of Sulawesi. In a study from 2008, one individual was seen copying a flatfish nearly 500 times over five days, suggesting this may be a favorite disguise. DNA research also indicates that its long arms and flatfish-like way of swimming developed at the same time.' },
    ],
    recap: ['A small octopus with slender arms and reflective skin.', 'It forages over sand for fish and crustaceans.', 'It can copy many animals, possibly to suit the situation.', 'Both parents die within months of mating.', 'It favors shallow sand and mud in the Indo-Pacific.'],
    sources: [
      { title: 'Wikipedia: Mimic octopus', url: 'https://en.wikipedia.org/wiki/Mimic_octopus', checked: '2026-12-28' },
      { title: 'National Geographic: Mimic Octopus', url: 'https://www.nationalgeographic.com/animals/invertebrates/facts/mimic-octopus', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
};
