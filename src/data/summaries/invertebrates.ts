import type { Summary } from './types';

export const invertebrates: Record<string, Summary> = {
  monarch: {
    cards: [
      { topic: 'body', title: 'Bright colors that send a warning', text: 'A monarch’s orange wings warn predators that it is poisonous. Black borders and veins cross the wings. Females have thicker veins, while males carry a small dark patch of scent scales on each hind wing, used in courtship. From a distance, a monarch can blend into its surroundings, and its spots can sometimes look like a larger animal’s eyes.' },
      { topic: 'food', title: 'Leaves first, then flower nectar', text: 'A monarch’s diet changes completely as it grows up. Caterpillars eat milkweed and store its cardiac glycosides, natural chemicals that protect them from predators. Adults drink nectar from many kinds of flowers. They prefer sturdy plants with fairly flat blooms, such as sunflowers and asters, or long clusters of many small flowers.' },
      { topic: 'behavior', title: 'Two North American migration routes', text: 'North America has two distinct monarch populations that travel to different winter homes. Those breeding in the East spend winter in the volcanic mountains of central Mexico. Western breeders head to the California coast. No single butterfly makes the whole yearly round trip. Each one covers only part of a journey that takes several generations and carries many risks.' },
      { topic: 'family', title: 'From one egg to a butterfly', text: 'A female lays her eggs one at a time, usually under a young milkweed leaf. The caterpillar grows through five stages, shedding its skin after each. It then forms a chrysalis, a protective case where its body transforms. The trip from egg to adult takes as little as 25 days in warmth, or up to seven weeks in cool spring weather.' },
      { topic: 'home', title: 'Open country and sheltering trees', text: 'Monarchs mostly live in open country, where breeding depends on finding milkweed. Frost is a danger to them, and in winter they need dense tree cover. Many California winter sites are in eucalyptus trees, which were brought from Australia. Beyond the Americas, the monarch species also lives in places such as Australia, New Zealand and Western Europe.' },
      { topic: 'threats', title: 'Shrinking winter colonies', text: 'Far fewer monarchs now gather at winter sites than in the 1990s. A 2014 comparison found drops of more than 90 percent east of the Rocky Mountains and more than 50 percent in the West. Milkweed losses have been linked to crops engineered to survive weed killers. Weather and road traffic also take a toll. Natural predators are not blamed for the long decline.' },
      { topic: 'people', title: 'A butterfly many people champion', text: 'The monarch is the state insect of seven US states. It was also the first butterfly to have its genome, its full set of genetic instructions, sequenced. Concern over falling winter numbers has inspired conservation work. Efforts include asking farm companies and others to leave unsprayed areas for breeding, and creating flower habitat along roads and power lines.' },
    ],
    recap: ['Orange wings warn that this butterfly is poisonous.', 'Caterpillars need milkweed, while adults drink flower nectar.', 'Eastern and western monarchs winter in different places.', 'Winter colonies have shrunk sharply since the 1990s.', 'Unsprayed land and flower habitat can help.'],
    sources: [
      { title: 'Wikipedia: Monarch butterfly', url: 'https://en.wikipedia.org/wiki/Monarch_butterfly', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Danaus plexippus', url: 'https://animaldiversity.org/accounts/Danaus_plexippus/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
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
