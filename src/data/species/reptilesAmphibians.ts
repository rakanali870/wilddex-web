import { make } from './make';

export const reptilesAmphibians = [
  make({
    id: 'komodo-dragon', name: 'Komodo Dragon', latin: 'Varanus komodoensis', iucn: 'EN', group: 'Reptile',
    habitat: 'Dry forest & savanna', range: 'Indonesia', size: 'Up to 3 m', colors: ['#5B5136', '#786B48'],
    lessons: [
      ['The heaviest lizard on Earth', 'Komodo dragons live on a handful of Indonesian islands. A large male can weigh as much as an adult person. They eat almost any meat they can find, from insects to deer and buffalo.'],
      ['A bite with venom', 'People once thought dirty mouths made their bite deadly. Research has since found glands that produce venom, which can lower blood pressure and stop blood from clotting. In 2024 scientists also reported iron-coated edges on their teeth.', 'How do they smell a meal from far away?', 'They flick a forked tongue to collect scents, and can detect a dead animal several kilometers away.'],
      ['Rising seas, shrinking islands', 'Komodo dragons can only live in a small area, and warming could shrink the habitat that suits them. The species moved to Endangered in 2021. Many live inside Komodo National Park.'],
    ],
    quiz: [
      ['What makes a Komodo dragon’s bite dangerous?', 'Venom', 'Electric shocks', 'Very hot breath', 'Poisonous spit it shoots', 'Glands in the jaw make venom.'],
      ['How does it pick up distant scents?', 'With its forked tongue', 'With its feet', 'With its tail tip', 'With its ears', 'The tongue carries scent to a special organ in the mouth.'],
      ['Which country do wild Komodo dragons live in?', 'Indonesia', 'Australia', 'Brazil', 'Madagascar', 'They live on a few Indonesian islands.'],
    ],
  }),
  make({
    id: 'green-sea-turtle', name: 'Green Sea Turtle', latin: 'Chelonia mydas', iucn: 'LC', group: 'Reptile',
    habitat: 'Warm seas & beaches', range: 'Tropical & subtropical oceans', size: '~1–1.2 m shell', colors: ['#1F6A5F', '#2E8577'],
    sources: ['https://news.mongabay.com/short-article/2025/10/green-turtle-rebounds-moving-from-endangered-to-least-concern/', 'https://www.smithsonianmag.com/smart-news/after-decades-of-decline-some-good-news-is-here-for-green-sea-turtles-180987535/', 'https://www.popsci.com/environment/green-sea-turtles-not-endangered/'],
    lessons: [
      ['Green on the inside', 'Green turtles are named for the color of their body fat, not their shell. The green comes from their diet: adults eat mostly seagrass and algae. They are the great grazers of underwater meadows.'],
      ['A built-in compass', 'Females often return to nest near the beach where they hatched, sometimes after crossing whole oceans. Experiments suggest that sea turtles sense Earth’s magnetic field and use it to find their way.', 'What decides if a hatchling is male or female?', 'The temperature of the nest. Warmer sand makes more females.'],
      ['A real success story', 'People hunted green turtles heavily for meat and eggs. Decades of protected beaches, trade bans and nets with escape hatches paid off. In October 2025 the species moved from Endangered all the way to Least Concern, though some groups are still at risk.', 'How much has the global population grown since the 1970s?', 'It is a reminder that long-term conservation can work.', '~28%'],
    ],
    quiz: [
      ['Why is it called a green turtle?', 'Its body fat is green', 'Its shell is bright green', 'It hatches green', 'It lives in green water', 'A plant-based diet colors its fat.'],
      ['What do adults mostly eat?', 'Seagrass and algae', 'Jellyfish and squid', 'Crabs and clams', 'Small fish', 'They graze on underwater plants.'],
      ['What happened to its status in 2025?', 'It improved to Least Concern', 'It worsened to Endangered', 'It was declared extinct', 'It was removed from the list', 'Decades of conservation helped numbers grow.'],
    ],
  }),
  make({
    id: 'tuatara', name: 'Tuatara', latin: 'Sphenodon punctatus', iucn: 'LC', group: 'Reptile',
    habitat: 'Forested islands', range: 'New Zealand', size: 'Up to 60 cm', colors: ['#4F5E3A', '#6A7B4F'],
    sources: ['https://taronga.org.au/node/27541', 'https://aucklandzoo.co.nz/animals/tuatara', 'https://animals.sandiegozoo.org/node/139'],
    lessons: [
      ['It looks like a lizard. It isn’t.', 'The tuatara is the last survivor of a group of reptiles that lived alongside the dinosaurs. All of its relatives died out about 60 million years ago. Its closest living relatives are lizards and snakes.'],
      ['The third eye', 'On top of its head, a tuatara has a third eye with a lens and a retina. It senses light, not pictures, and may help the animal judge the time of day or season. Scales cover it within months of hatching.', 'How long can a tuatara live?', 'About 60 years is common, and some reach a century.', '100 years'],
      ['Warm nests, more males', 'Nest temperature decides whether a tuatara is male or female, and warmer nests make more males. That makes a warming climate a worry. Clearing rats from islands has helped the species, which is listed as Least Concern.'],
    ],
    quiz: [
      ['What is a tuatara?', 'The last of an ancient reptile group', 'A type of iguana', 'A small crocodile', 'A legless lizard', 'It belongs to its own order of reptiles.'],
      ['What does its third eye sense?', 'Light', 'Heat from prey', 'Smells', 'Sound', 'It may help track the time of day or season.'],
      ['What do warmer nests produce?', 'More males', 'More females', 'Larger eggs', 'Twins', 'In tuatara, higher nest temperatures make more males.'],
    ],
  }),
  make({
    id: 'eastern-box-turtle', name: 'Eastern Box Turtle', latin: 'Terrapene carolina', iucn: 'VU', group: 'Reptile', nearby: true,
    habitat: 'Woodland & meadows', range: 'Eastern United States', size: '11–18 cm shell', colors: ['#6B4A1F', '#87602C'],
    sources: ['https://portal.ct.gov/deep/wildlife/fact-sheets/eastern-box-turtle', 'https://www.nps.gov/articles/species-spotlight-box-turtle.htm', 'https://nationalzoo.si.edu/node/10462'],
    lessons: [
      ['A turtle that lives on land', 'Box turtles roam damp woods and fields, eating mushrooms, berries, worms and slugs. The yellow and orange marks on each shell are unique, a bit like a fingerprint. Many males have red eyes.'],
      ['The living box', 'The lower shell has a hinge. When scared, a box turtle pulls in its head, legs and tail and shuts the shell almost completely. A healthy adult has few predators that can get inside.', 'How long can a box turtle live?', 'Often 50 years or more, and some may pass 100.'],
      ['Never move it far', 'A box turtle may spend its life in an area smaller than a few football fields and will try to return if moved. If one is crossing a road and it’s safe for you, carry it across in the direction it was heading. Don’t take it home.'],
    ],
    quiz: [
      ['How does a box turtle protect itself?', 'It closes its hinged shell', 'It runs to water', 'It sprays a bad smell', 'It bites and holds on', 'A hinge lets the lower shell shut.'],
      ['You find one crossing a road. What helps most?', 'Move it the way it was heading', 'Take it to a new forest', 'Put it in a pond', 'Keep it as a pet', 'It knows its home area and needs to stay in it.'],
      ['What is unique about each box turtle?', 'Its shell pattern', 'Its number of legs', 'Its favorite tree', 'Its blood color', 'Markings differ from turtle to turtle.'],
    ],
  }),
  make({
    id: 'gharial', name: 'Gharial', latin: 'Gavialis gangeticus', iucn: 'CR', group: 'Reptile',
    habitat: 'Deep, clean rivers', range: 'India & Nepal', size: '3.5–6 m', colors: ['#4B5F4D', '#647D66'],
    lessons: [
      ['The crocodile with tweezers', 'A gharial’s jaws are long, thin and lined with about 100 sharp, interlocking teeth. That shape slices through water and snaps up fish. It isn’t built for large prey like people or deer.'],
      ['A pot on the nose', 'Adult males grow a round bump at the tip of the snout. In Hindi, a “ghara” is a kind of clay pot, which gave the animal its name. The bump helps make buzzing sounds and bubbles that attract females.', 'Are gharial fathers involved?', 'Yes. Males have been seen guarding huge groups of hatchlings, even carrying them on their backs.'],
      ['Running out of river', 'Gharials need fast rivers and sandy banks. Dams, sand mining and fishing nets have left only a small number in the wild. The species is Critically Endangered. Protected rivers such as the Chambal are vital.'],
    ],
    quiz: [
      ['What are a gharial’s thin jaws best for?', 'Catching fish', 'Crushing turtles', 'Hunting deer', 'Digging burrows', 'Thin jaws move quickly through water.'],
      ['Which gharials have a bump on the snout?', 'Adult males', 'All hatchlings', 'Adult females', 'Every adult', 'It grows on males as they mature.'],
      ['What do gharials need to nest?', 'Sandy river banks', 'Tall trees', 'Rocky caves', 'Salty beaches', 'They lay eggs in sand beside rivers.'],
    ],
  }),
  make({
    id: 'gila-monster', name: 'Gila Monster', latin: 'Heloderma suspectum', iucn: 'NT', group: 'Reptile',
    habitat: 'Desert', range: 'Southwestern US, northwestern Mexico', size: 'Up to 55 cm', colors: ['#8A4430', '#A65B42'],
    lessons: [
      ['A lizard in beads', 'The Gila monster (say “HEE-la”) is covered in small, bead-like scales in black and pink or orange. The bold pattern warns other animals to stay away. It is the largest lizard native to the United States.'],
      ['Slow, but venomous', 'It delivers venom by biting and chewing. The bite is very painful but rarely kills people, and these shy lizards would rather hide. A compound in the venom inspired a medicine used for type 2 diabetes.', 'How often does it need to eat?', 'Not often. It stores fat in its tail and may need only a few large meals a year.'],
      ['Mostly underground', 'Gila monsters spend over 90 percent of their time in burrows. Growing cities, roads and illegal collecting threaten them. They are Near Threatened and protected by law where they live. Never handle one.'],
    ],
    quiz: [
      ['Where does a Gila monster store fat?', 'In its tail', 'In its cheeks', 'In a hump', 'In its feet', 'A thick tail means a well-fed lizard.'],
      ['What did its venom help scientists create?', 'A diabetes medicine', 'A sleeping pill', 'A sunscreen', 'A type of glue', 'One compound inspired a type 2 diabetes treatment.'],
      ['Where does it spend most of its time?', 'Underground', 'In trees', 'In rivers', 'On sunny rocks', 'It stays in burrows more than 90 percent of the time.'],
    ],
  }),
  make({
    id: 'panther-chameleon', name: 'Panther Chameleon', latin: 'Furcifer pardalis', iucn: 'LC', group: 'Reptile',
    habitat: 'Coastal forest', range: 'Madagascar', size: 'Up to 50 cm', colors: ['#1E7070', '#2C8C85'],
    lessons: [
      ['A different color in every region', 'Male panther chameleons can be blue, green, red or orange, depending on which part of Madagascar they come from. Females are usually tan or peach. About half of all chameleon species live on this one island.'],
      ['Crystals in the skin', 'Chameleons change color by shifting tiny crystals in their skin, which changes the light they reflect. They do it mostly to send signals and control body heat, not to match whatever they stand on.', 'How does a chameleon catch insects?', 'It shoots out a sticky tongue that can be longer than its body, in a fraction of a second.'],
      ['Eyes that split up', 'Each eye can turn on its own, so a chameleon can look two ways at once. When it spots an insect, both eyes lock on to judge the distance. The species is Least Concern, but its forests are shrinking.'],
    ],
    quiz: [
      ['Why do chameleons mostly change color?', 'To signal and control heat', 'To match any background', 'Because they are hungry', 'To glow at night', 'Mood, rivals and temperature all play a part.'],
      ['How do they change color?', 'By shifting tiny skin crystals', 'By growing new skin', 'By drinking colored water', 'By rubbing on leaves', 'Crystal spacing changes the reflected light.'],
      ['What can their eyes do?', 'Move separately', 'See through leaves', 'Close sideways only', 'Glow in the dark', 'Each eye can point in a different direction.'],
    ],
  }),
  make({
    id: 'golden-poison-frog', name: 'Golden Poison Frog', latin: 'Phyllobates terribilis', iucn: 'EN', group: 'Amphibian',
    habitat: 'Rainforest', range: 'Pacific coast of Colombia', size: '~5 cm', colors: ['#8A6410', '#A67C1B'],
    sources: ['https://en.wikipedia.org/wiki/Golden_poison_frog', 'https://www.nationalgeographic.com/animals/amphibians/facts/golden-poison-frog', 'https://www.nationalgeographic.com/animals/2018/11/poison-dart-frogs-breeding-colombia-wildlife/'],
    lessons: [
      ['Small, bright and deadly', 'This frog is only about as long as your thumb, yet it is one of the most poisonous animals known. Its bright skin is a warning. It lives in a tiny patch of rainforest on Colombia’s Pacific coast.'],
      ['Poison from its food', 'The frog doesn’t seem to make its poison from nothing. Scientists think it gets the ingredients from insects it eats. Frogs raised in captivity on other food are not toxic.', 'How did people use the poison?', 'The Emberá people of Colombia have long used it on the tips of blowgun darts for hunting.'],
      ['A very small home', 'Because it lives in such a small area, every cleared piece of forest matters. The species is endangered. Community reserves in Colombia protect some of what remains.'],
    ],
    quiz: [
      ['Where does its poison probably come from?', 'The insects it eats', 'Sunlight', 'River mud', 'Flowers it sleeps in', 'Captive frogs on other diets lose the toxin.'],
      ['What does its bright color tell predators?', 'Stay away', 'Come closer', 'I am asleep', 'I am a plant', 'Bright warning colors advertise danger.'],
      ['Which country is it from?', 'Colombia', 'Kenya', 'Thailand', 'Mexico', 'It lives on Colombia’s Pacific coast.'],
    ],
  }),
  make({
    id: 'wood-frog', name: 'Wood Frog', latin: 'Lithobates sylvaticus', iucn: 'LC', group: 'Amphibian', nearby: true,
    habitat: 'Woodland & vernal pools', range: 'Alaska & Canada to the southern Appalachians', size: '4–8 cm', colors: ['#6A4B33', '#866247'],
    sources: ['https://www.nps.gov/gaar/learn/nature/wood-frog-page-2.htm', 'https://audubon.org/news/frogs-freeze-survive-alaskan-winter', 'https://pubmed.ncbi.nlm.nih.gov/24737762/'],
    lessons: [
      ['The frog in the mask', 'A dark patch behind each eye gives the wood frog a robber’s mask. In early spring, males gather in woodland pools and make a clucking chorus that sounds a bit like ducks.'],
      ['The frog that freezes', 'In winter, wood frogs lie under leaves and freeze. Ice fills the space around their organs, and the heart and breathing stop. The liver floods the body with sugar that protects the cells. In spring, they thaw and hop away.', 'How long can a frog in Alaska stay frozen?', 'Up to eight months of the year.', '8 months'],
      ['Pools that disappear', 'Wood frogs breed in vernal pools, which fill in spring and dry up by summer. No fish means safer tadpoles. These small pools are easy to overlook and easy to destroy. The species is Least Concern.'],
    ],
    quiz: [
      ['What protects a frozen wood frog’s cells?', 'Sugar', 'Salt', 'Thick fur', 'Hot blood', 'The liver releases large amounts of glucose.'],
      ['Why are vernal pools good for tadpoles?', 'They have no fish', 'They stay warm all year', 'They are very deep', 'They are salty', 'Pools that dry up can’t support fish.'],
      ['What happens to its heart while frozen?', 'It stops', 'It speeds up', 'It moves', 'It glows', 'The heart restarts after the frog thaws.'],
    ],
  }),
  make({
    id: 'hellbender', name: 'Hellbender', latin: 'Cryptobranchus alleganiensis', iucn: 'VU', group: 'Amphibian', nearby: true,
    habitat: 'Cool, rocky streams', range: 'Appalachians & Ozarks, USA', size: '30–60 cm', colors: ['#5C4433', '#775A45'],
    sources: ['https://www.fws.gov/node/35101', 'https://Wikipedia.com/wiki/Hellbender', 'https://nature.org/en-us/get-involved/how-to-help/animals-we-protect/hellbender-salamander'],
    lessons: [
      ['Snot otter, lasagna lizard', 'Those are real nicknames for the hellbender, the largest salamander in North America. It has a flat head and frilly folds of skin along its sides. It is harmless to people.'],
      ['Breathing through skin', 'Adults have lungs but barely use them to breathe. They take in oxygen through their wrinkled skin, so they need cool, clean, flowing water. By day they hide under large flat rocks. By night they hunt crayfish.', 'Who guards the eggs?', 'The male. He protects a nest under a rock and is sometimes called a den master.'],
      ['Leave the rocks alone', 'Mud, pollution, dams and disease are hurting hellbenders. The species is Vulnerable, and US officials proposed listing the eastern hellbender as endangered in 2024. You can help by not moving rocks in streams.'],
    ],
    quiz: [
      ['How do hellbenders mostly breathe?', 'Through their skin', 'Through their tail', 'With large gills', 'With their tongue', 'Skin folds give more surface for oxygen.'],
      ['How can you help hellbenders?', 'Leave stream rocks in place', 'Stack rocks into towers', 'Feed them bread', 'Move them to ponds', 'Large rocks are their homes and nest sites.'],
      ['What do hellbenders mostly eat?', 'Crayfish', 'Seeds', 'Birds', 'Algae', 'They hunt crayfish at night.'],
    ],
  }),
];
