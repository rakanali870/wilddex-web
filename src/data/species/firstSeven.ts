import { make } from './make';

// The seven animals from the original Daily Creature prototype.
export const firstSeven = [
  make({
    id: 'axolotl', name: 'Axolotl', latin: 'Ambystoma mexicanum', iucn: 'CR', group: 'Amphibian',
    habitat: 'Freshwater', range: 'Xochimilco canals, Mexico City', size: '~23 cm', colors: ['#A84464', '#C2577A'],
    lessons: [
      ['A salamander that never grows up', 'Most salamanders lose their gills and move onto land as adults. Axolotls skip that step. They stay aquatic their whole lives and keep the feathery external gills of a larva. Biologists call this neoteny.', 'Where do wild axolotls live?', 'In the canals of Xochimilco, in the south of Mexico City. They have also been confirmed in a lake at Chapultepec, in the same city. That tiny range is a big part of why they are in trouble.'],
      ['Regrowing almost anything', 'Lose a leg? An axolotl grows a complete new one, bones and nerves included, with no scar. They can also repair their spinal cord and parts of their heart and brain. Researchers study them to learn how tissue regeneration might work in people.', 'Guess: how much of a limb can it regrow?', 'The whole limb, fully working.', '100%'],
      ['Common in tanks, rare in the wild', 'Many axolotls live in aquariums and labs, yet the wild population is critically endangered. City growth, water pollution, and introduced fish like tilapia and carp have shrunk their home. Local farmers are helping by restoring traditional chinampa wetlands that act as refuges.'],
    ],
    quiz: [
      ['What does neoteny mean for the axolotl?', 'It keeps larval features as an adult', 'It changes color with its mood', 'It can breathe only on land', 'It hibernates through winter', 'Axolotls keep their larval gills and stay aquatic for life.'],
      ['Which body parts can an axolotl regrow?', 'Legs and parts of its heart', 'Only the tip of its tail', 'Only its gills', 'Nothing once it is grown', 'It can regrow limbs, spinal cord tissue and parts of the heart.'],
      ['Where do wild axolotls naturally live?', 'Xochimilco, Mexico City', 'The Amazon River', 'Lake Victoria', 'The Florida Everglades', 'Xochimilco is one of the lakes they are native to.'],
    ],
  }),
  make({
    id: 'mantis-shrimp', name: 'Peacock Mantis Shrimp', latin: 'Odontodactylus scyllarus', iucn: 'NE', group: 'Invertebrate',
    habitat: 'Coral reefs', range: 'Indo-Pacific reefs', size: '3–18 cm', colors: ['#1E6FB0', '#23857E'],
    lessons: [
      ['Not a shrimp, not a mantis', 'The peacock mantis shrimp is a stomatopod, a crustacean cousin of crabs and lobsters. It lives in burrows on Indo-Pacific reefs and hunts snails, crabs, and clams with a pair of folded club-like limbs.'],
      ['One of the fastest punches in the ocean', 'Its clubs lock back like a spring and snap forward with extreme acceleration. The strike is so fast it forms a cavitation bubble in the water, which hits the prey a second time when it collapses.', 'Guess: how fast does the club move?', 'That is about 80 km/h underwater, fast enough to crack shells.', 'Up to 23 m/s'],
      ['Eyes like no other', 'People see color with three types of cone cells. The peacock mantis shrimp has 12 types of photoreceptors and can detect polarized and ultraviolet light. Each eye moves on its own stalk and can judge depth by itself.', 'How many photoreceptor types does it have?', 'Compared with our 3 cone types. Oddly, tests suggest it is not better than us at telling similar colors apart.', '12'],
    ],
    quiz: [
      ['What happens when the mantis shrimp strikes?', 'A bubble forms and collapses', 'It releases ink', 'It sheds its shell', 'It glows blue', 'The bubble’s collapse delivers a second shock.'],
      ['How many types of cone cell do most humans have?', '3', '1', '8', '16', 'Most people have three. The peacock mantis shrimp has 12 photoreceptor types.'],
      ['Mantis shrimp are most closely related to…', 'Crabs and lobsters', 'Praying mantises', 'Octopuses', 'Sea stars', 'They are crustaceans, like crabs and lobsters.'],
    ],
  }),
  make({
    id: 'sunda-pangolin', name: 'Sunda Pangolin', latin: 'Manis javanica', iucn: 'CR', group: 'Mammal',
    habitat: 'Forest', range: 'Southeast Asia', size: '40–65 cm body', colors: ['#7A5A2E', '#8F6A34'],
    lessons: [
      ['Mammals covered in scales', 'Pangolins are wrapped in overlapping scales made of keratin, the same protein as your fingernails. When threatened they curl into a tight ball. The name comes from a Malay word for something that rolls up.'],
      ['An insect-eating machine', 'Pangolins have no teeth. They rip open ant and termite nests with strong claws, then slurp up insects with a long, sticky tongue. Small stones in their stomach help grind the food.', 'Guess: how many insects can one pangolin eat in a year?', 'A commonly cited estimate. That makes them natural pest control for forests and farms.', '~70 million'],
      ['Hunted for their scales', 'All eight long-recognized pangolin species are threatened, mostly by poaching for their scales and meat. Commercial international trade in wild pangolins has been banned since 2017. Rescue centers rehabilitate seized pangolins and release them into protected forests.'],
    ],
    quiz: [
      ['Pangolin scales are made of…', 'Keratin', 'Bone', 'Chitin', 'Enamel', 'Keratin, the same protein as hair and fingernails.'],
      ['What is the biggest threat to pangolins?', 'Illegal wildlife trade', 'Climate change', 'Disease', 'Volcanoes', 'Poaching and trafficking are the main threat.'],
      ['How do pangolins grind food without teeth?', 'With stones in the stomach', 'They only drink liquids', 'With sharp tongue ridges', 'With their claws', 'Small swallowed stones help grind food in the stomach.'],
    ],
  }),
  make({
    id: 'arctic-tern', name: 'Arctic Tern', latin: 'Sterna paradisaea', iucn: 'LC', group: 'Bird',
    habitat: 'Coasts & open ocean', range: 'Arctic to Antarctic', size: '33–36 cm', colors: ['#3E5C7E', '#55799E'],
    lessons: [
      ['A bird that chases summer', 'Arctic terns nest in the far north, then fly to the edge of Antarctica for the southern summer. They see two summers a year.'],
      ['A record-breaking migration', 'Tracking devices on terns from Greenland and Iceland recorded yearly journeys of about 71,000 km on average. Instead of flying straight, they follow winding routes that ride prevailing winds and stop to feed in rich patches of ocean.', 'Guess: how far might a tern fly in its lifetime?', 'Terns can live more than 30 years. That may add up to roughly three round trips to the Moon.', '~2.4M km'],
      ['Common, but not carefree', 'The species is listed as Least Concern, but local colonies are sensitive to changes in their fish prey and to disturbance at nesting beaches. Birders help by reporting sightings to community science projects.'],
    ],
    quiz: [
      ['Why do Arctic terns see two summers each year?', 'They migrate from pole to pole', 'They live on the equator', 'They hibernate in winter', 'They fly only at night', 'They breed in the Arctic summer and spend the southern summer near Antarctica.'],
      ['Why do terns fly winding routes?', 'To use prevailing winds', 'To avoid predators', 'They get lost', 'To stay near cities', 'Riding the winds saves energy on the long trip.'],
      ['A tern’s lifetime distance is roughly equal to…', 'Three round trips to the Moon', 'Once around Earth', 'One trip to Mars', 'Crossing the US twice', 'About 2.4 million km, or three trips to the Moon and back.'],
    ],
  }),
  make({
    id: 'tardigrade', name: 'Tardigrade', latin: 'Phylum Tardigrada', iucn: 'NE', group: 'Invertebrate', nearby: true,
    habitat: 'Moss, soil, water', range: 'Worldwide', size: '0.1–1.5 mm', colors: ['#5B4A8B', '#7560AE'],
    lessons: [
      ['The water bear', 'Tardigrades are eight-legged micro-animals, usually under half a millimeter long. They live almost everywhere there is a film of water: moss on a sidewalk, deep-sea mud, mountain tops. You can look for them yourself with a cheap microscope and some damp moss.'],
      ['Pausing life itself', 'When their home dries out, many tardigrades pull in their legs, lose most of their water, and curl into a dry form called a tun. In this state their metabolism nearly stops. Add water, and they can wake up and walk away.', 'Where have tardigrades survived as tuns?', 'In 2007 tardigrades flew on a satellite and were exposed to vacuum. Some came back alive and even laid eggs.', 'Space'],
      ['Tough, not invincible', 'Tardigrades survive extremes by waiting them out, not by thriving in them. Active tardigrades are fragile, and long spells of heat can harm them. There are over 1,300 known species, and new ones are still being described.'],
    ],
    quiz: [
      ['What is a dried, dormant tardigrade called?', 'A tun', 'A cyst', 'A pupa', 'A spore', 'A tun: legs tucked in, water lost, metabolism near zero.'],
      ['How many legs does a tardigrade have?', '8', '4', '6', '10', 'Eight stubby legs, usually with tiny claws.'],
      ['Where is a good place to look for tardigrades?', 'Damp moss', 'Dry sand dunes', 'Inside solid rock', 'Car engines', 'Moss and lichen are classic hunting grounds.'],
    ],
  }),
  make({
    id: 'okapi', name: 'Okapi', latin: 'Okapia johnstoni', iucn: 'EN', group: 'Mammal',
    habitat: 'Rainforest', range: 'Democratic Republic of the Congo', size: '1.5 m at shoulder', colors: ['#6B3A2A', '#8E5036'],
    lessons: [
      ['Striped like a zebra, related to a giraffe', 'The okapi’s striped legs make people guess zebra, but its closest living relative is the giraffe. In the wild it lives only in the rainforests of the Democratic Republic of the Congo. Western science did not describe it until 1901.'],
      ['A tongue that does it all', 'Like giraffes, okapis have a long, dark, flexible tongue. They use it to strip leaves from branches, and it is long enough to clean their own eyes and ears.', 'Guess: what do the stripes do?', 'They likely help camouflage the okapi in dappled forest light, and may help a calf follow its mother.'],
      ['A shy national symbol', 'Okapis are endangered because of habitat loss, mining, and hunting. The Okapi Wildlife Reserve protects part of their range, and rangers there work in difficult conditions to keep the forest intact.'],
    ],
    quiz: [
      ['The okapi’s closest living relative is the…', 'Giraffe', 'Zebra', 'Horse', 'Antelope', 'Despite the stripes, it is a giraffe relative.'],
      ['Where do okapis live in the wild?', 'DR Congo rainforest', 'Kenyan savanna', 'Indian grasslands', 'Madagascar', 'Only in the rainforests of the DR Congo.'],
      ['What can an okapi clean with its tongue?', 'Its ears', 'Its tail', 'Its hooves', 'Its back', 'Its tongue reaches its eyes and ears.'],
    ],
  }),
  make({
    id: 'superb-lyrebird', name: 'Superb Lyrebird', latin: 'Menura novaehollandiae', iucn: 'LC', group: 'Bird',
    habitat: 'Temperate forest', range: 'Southeastern Australia', size: '~1 m with tail', colors: ['#4D5A2A', '#65722F'],
    lessons: [
      ['A pheasant-sized songbird', 'The superb lyrebird is one of the world’s largest songbirds. The male’s tail has 16 feathers, including two outer ones that form a lyre shape. He fans the tail over his head during courtship.'],
      ['The ultimate mimic', 'Males copy the calls of many other bird species with remarkable accuracy. They weave these into long performances while dancing on cleared mounds of earth.', 'What human-made sounds have lyrebirds copied?', 'Recordings show birds imitating camera shutters and chainsaws, mostly birds in captivity or used to people.'],
      ['Forest engineers', 'While foraging, lyrebirds turn over huge amounts of leaf litter and soil. This mixes nutrients and can reduce fuel for bushfires. The species is Least Concern, but the 2019–20 Australian bushfires burned a large share of its habitat.'],
    ],
    quiz: [
      ['What is the lyrebird most famous for?', 'Mimicking sounds', 'Diving underwater', 'Flying backwards', 'Building towers', 'Its mimicry is among the best of any animal.'],
      ['How does lyrebird foraging help the forest?', 'It turns over soil and litter', 'It plants trees', 'It eats invasive plants', 'It spreads pollen', 'Moving litter and soil cycles nutrients and can lower fire fuel.'],
      ['Where do superb lyrebirds live?', 'Southeastern Australia', 'New Zealand', 'Borneo', 'Patagonia', 'Forests of southeastern Australia.'],
    ],
  }),
];
