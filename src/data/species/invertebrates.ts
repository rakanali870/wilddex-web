import { make } from './make';

export const invertebrates = [
  make({
    id: 'monarch', name: 'Migratory Monarch', latin: 'Danaus plexippus plexippus', iucn: 'VU', group: 'Invertebrate', nearby: true,
    habitat: 'Meadows & gardens', range: 'North America', size: '9–10 cm wingspan', colors: ['#9A4A12', '#B5611F'],
    sources: ['https://iucn.org/story/202603/communities-building-future-monarch-butterfly', 'https://iucn.org/node/45912?language=en'],
    lessons: [
      ['Wings on a mission', 'Each fall, millions of monarchs fly from as far as southern Canada to mountain forests in central Mexico. They have never been there before. They gather so thickly that branches bend.'],
      ['A relay race north', 'The butterflies that return in spring don’t make it all the way. They lay eggs and die, and their young carry on. It takes three to four generations to complete the loop. A sun compass, timed by clocks in their antennae, guides them.', 'Guess: how far is the fall trip?', 'One generation flies the whole way south.', '4,000+ km'],
      ['Plant some milkweed', 'Monarch caterpillars eat only milkweed, which makes them taste bad to birds. Less milkweed, fewer forests and pesticides have hurt them. The migratory monarch is Vulnerable. Native milkweed and flowers in a garden really help.'],
    ],
    quiz: [
      ['What do monarch caterpillars eat?', 'Milkweed', 'Grass', 'Rose petals', 'Tree bark', 'Without milkweed there are no monarchs.'],
      ['Where do these monarchs spend winter?', 'Mountain forests in Mexico', 'Barns in Canada', 'Caves in Texas', 'Beaches in Brazil', 'They cluster on trees in central Mexico.'],
      ['How do monarchs complete the yearly loop?', 'Over several generations', 'One butterfly flies it all', 'They ride on birds', 'They follow rivers by boat', 'It takes three to four generations.'],
    ],
  }),
  make({
    id: 'mimic-octopus', name: 'Mimic Octopus', latin: 'Thaumoctopus mimicus', iucn: 'LC', group: 'Invertebrate',
    habitat: 'Sandy & muddy seafloor', range: 'Indo-Pacific', size: 'Up to ~60 cm with arms', colors: ['#6B4038', '#87564C'],
    lessons: [
      ['The master of disguise', 'Scientists only described this striped octopus in 2005. Unlike most octopuses, it hunts in daylight on open sand with nowhere to hide, so it has an unusual solution.'],
      ['Playing dangerous characters', 'The mimic octopus changes shape and movement to look like other animals. It can flatten its arms and ripple like a toxic flatfish, or spread them like the spines of a lionfish.', 'How might it copy a sea snake?', 'It hides six arms in a hole and waves two in opposite directions, like a banded sea snake.'],
      ['Three hearts, short life', 'Like other octopuses, it has three hearts, blue blood and a nervous system spread through its arms. Octopus lives are short, often a year or two. The species is Least Concern, though little is known about its numbers.'],
    ],
    quiz: [
      ['What is this octopus famous for?', 'Imitating other animals', 'Living on land', 'Building houses', 'Glowing red', 'It copies the look and movement of dangerous animals.'],
      ['How many hearts does an octopus have?', '3', '1', '2', '8', 'Two serve the gills, and one serves the body.'],
      ['Where does the mimic octopus hunt?', 'Open sand in daylight', 'Coral caves at night', 'Frozen seas', 'Deep trenches', 'With nowhere to hide, disguise is useful.'],
    ],
  }),
  make({
    id: 'horseshoe-crab', name: 'Atlantic Horseshoe Crab', latin: 'Limulus polyphemus', iucn: 'VU', group: 'Invertebrate', nearby: true,
    habitat: 'Shallow bays & beaches', range: 'Atlantic & Gulf coasts of North America', size: 'Up to 60 cm with tail', colors: ['#4F4A36', '#6A6349'],
    sources: ['https://www.nationalzoo.si.edu/node/16576', 'https://oceana.org/marine-life/american-horseshoe-crab/', 'https://ask.ifas.ufl.edu/publication/SG190'],
    lessons: [
      ['Older than dinosaurs', 'Horseshoe crabs aren’t true crabs. They are closer to spiders and scorpions. Fossils of their relatives go back 445 million years, about 200 million years before the first dinosaurs.'],
      ['Blue blood that saves lives', 'Their blood carries oxygen with copper instead of iron, so it is blue. It clots when it meets certain bacteria. Labs use it to check that vaccines and medical devices are clean, and newer lab-made versions can now do that job too.', 'Is the pointy tail a stinger?', 'No. It helps the animal steer and flip itself over. Never lift one by the tail.'],
      ['Eggs that feed the sky', 'In late spring, crowds come ashore to lay eggs, especially around Delaware Bay. Migrating shorebirds such as red knots depend on them. Harvesting has cut numbers, and the species is Vulnerable. If you see one upside down, gently turn it over by the sides of its shell.'],
    ],
    quiz: [
      ['Which animals are its closer relatives?', 'Spiders and scorpions', 'Lobsters and shrimp', 'Clams and snails', 'Turtles', 'Despite the name, it isn’t a true crab.'],
      ['Why is its blood blue?', 'It contains copper', 'It contains salt', 'It is very cold', 'It reflects the sky', 'Copper takes the place of the iron in our blood.'],
      ['How should you flip a stranded one?', 'By the sides of its shell', 'By its tail', 'With a kick', 'By one leg', 'The tail is easily injured.'],
    ],
  }),
  make({
    id: 'firefly', name: 'Common Eastern Firefly', latin: 'Photinus pyralis', iucn: 'LC', group: 'Invertebrate', nearby: true,
    habitat: 'Lawns, meadows & woodland edges', range: 'Eastern North America', size: '9–15 mm', colors: ['#2C3557', '#434F7A'],
    lessons: [
      ['Beetles with lanterns', 'Fireflies aren’t flies. They are beetles. This one is also called the Big Dipper, because the male draws a glowing letter J as he flashes and rises on summer evenings.'],
      ['Cold light', 'A chemical reaction in the abdomen makes the light, and almost none of the energy is lost as heat. Males flash in the air. Females in the grass answer with a flash of their own after a short, exact pause.', 'Is every answering flash friendly?', 'No. Some larger fireflies copy the female’s signal and eat the males that arrive.'],
      ['Turn off the porch light', 'Bright lights drown out firefly signals. Leaf litter, longer grass and fewer lawn chemicals help their young, which live in the soil and hunt worms and snails. This species is Least Concern, but some other fireflies are in trouble.'],
    ],
    quiz: [
      ['What kind of insect is a firefly?', 'A beetle', 'A fly', 'A moth', 'A wasp', 'Fireflies are beetles with light organs.'],
      ['Why do fireflies flash?', 'To find a mate', 'To stay warm', 'To see at night', 'To attract rain', 'Males and females trade signals.'],
      ['How can you help fireflies?', 'Turn off outdoor lights', 'Add brighter lamps', 'Spray the lawn', 'Rake up every leaf', 'Darkness lets them see each other’s signals.'],
    ],
  }),
  make({
    id: 'immortal-jellyfish', name: 'Immortal Jellyfish', latin: 'Turritopsis dohrnii', iucn: 'NE', group: 'Invertebrate',
    habitat: 'Coastal seas', range: 'Oceans worldwide', size: '~4.5 mm', colors: ['#5A3D74', '#77549A'],
    lessons: [
      ['Smaller than a pinky nail', 'An adult immortal jellyfish is only about 4.5 millimeters across, clear, with a red spot in the middle. It started out in the Mediterranean and has spread around the world, probably in ships’ ballast water.'],
      ['The reset button', 'When it is hurt, starving or old, this jellyfish can turn back into its younger form, a polyp on the seafloor. The polyp then buds off new jellyfish. It is like a butterfly turning back into a caterpillar.', 'So can it really live forever?', 'In theory it can repeat the cycle. In real life, most get eaten or die of disease.'],
      ['What can we learn?', 'Scientists have compared its genes with those of close relatives that can’t reset. They found differences in genes that repair and protect DNA. It won’t make people immortal, but it may teach us about aging.'],
    ],
    quiz: [
      ['What can the immortal jellyfish do?', 'Return to a younger stage', 'Live without water', 'Grow as big as a whale', 'Turn into a fish', 'It can go back to being a polyp.'],
      ['Why don’t they all live forever?', 'Many are eaten or get sick', 'They forget how', 'They freeze every winter', 'They run out of light', 'The ability doesn’t protect them from everything.'],
      ['How did it probably spread worldwide?', 'In ships’ ballast water', 'On birds’ feet', 'By flying', 'In rain clouds', 'Ships take on and release seawater.'],
    ],
  }),
  make({
    id: 'globe-skimmer', name: 'Globe Skimmer', latin: 'Pantala flavescens', iucn: 'LC', group: 'Invertebrate', nearby: true,
    habitat: 'Open air & rain pools', range: 'Warm regions worldwide', size: '~5 cm', colors: ['#7D5A12', '#99711E'],
    sources: ['https://www.lunduniversity.lu.se/article/study-supports-theory-dragonflies-migrate-across-indian-ocean', 'https://www.frontiersin.org/articles/10.3389/fevo.2021.698128', 'https://www.discovermagazine.com/the-sciences/how-dragonflies-make-the-most-extraordinary-journey-in-nature'],
    lessons: [
      ['The most widespread dragonfly', 'The globe skimmer, also called the wandering glider, lives in warm places all around the world. It weighs less than a gram and has turned up on remote islands and high in the Himalayas.'],
      ['Crossing an ocean', 'Evidence suggests that globe skimmers travel between India and East Africa across the Indian Ocean. A 2021 study found that they can’t do it on body fat alone. They need the right winds, and they glide to save energy.', 'Guess: how far is the open-water leg from the Maldives to Somalia?', 'The full round trip takes several generations.', '~2,500 km'],
      ['Following the rain', 'Their young grow up in water, so adults chase rainy seasons to find fresh pools. The young develop quickly, before the pools dry up. The species is Least Concern, but shifting winds could change its journey.'],
    ],
    quiz: [
      ['What do they need to cross the ocean?', 'The right winds', 'A full moon', 'Floating nests', 'Calm, still air', 'Body fat alone isn’t enough.'],
      ['Why do adults follow the rain?', 'Their young need fresh pools', 'They drink only rain', 'Rain keeps them cool', 'It hides them from birds', 'The young develop in water.'],
      ['How heavy is a globe skimmer?', 'Less than a gram', 'About 10 grams', 'About 50 grams', 'About 100 grams', 'A tiny traveler with a huge range.'],
    ],
  }),
];
