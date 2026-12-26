import { make } from './make';

export const mammals = [
  make({
    id: 'platypus', name: 'Platypus', latin: 'Ornithorhynchus anatinus', iucn: 'NT', group: 'Mammal',
    habitat: 'Rivers & streams', range: 'Eastern Australia, Tasmania', size: '40–60 cm', colors: ['#5A4632', '#7A5F42'],
    lessons: [
      ['The mammal that lays eggs', 'A platypus has fur and feeds its young milk, so it is a mammal. It also lays eggs. Only the platypus and the echidnas do both. With no nipples, mothers release milk through patches of skin, and the young lap it up.'],
      ['Hunting with its eyes shut', 'Underwater, a platypus closes its eyes, ears and nostrils. Its soft bill is packed with sensors that detect touch and the tiny electric signals made by the muscles of its prey. It sweeps its bill side to side to find insects, shrimp and worms.', 'What else is unusual about males?', 'They have a venomous spur on each back ankle. A sting is extremely painful to people.'],
      ['Rivers under pressure', 'Platypuses need clean water and firm banks for burrows. Drought, dams, land clearing and drowning in some traps have reduced their numbers in places. The species is listed as Near Threatened.'],
    ],
    quiz: [
      ['What makes the platypus so unusual among mammals?', 'It lays eggs', 'It has fur', 'It makes milk', 'It has a backbone', 'Only the platypus and echidnas are egg-laying mammals.'],
      ['How does a platypus find prey underwater?', 'Sensors in its bill', 'Very sharp eyesight', 'Bouncing sound waves', 'Its sense of smell', 'Its bill detects touch and weak electric signals.'],
      ['Where is the male platypus’s venom spur?', 'On its back ankles', 'On the tip of its tail', 'Inside its bill', 'Between its front toes', 'Males have a venomous spur on each back ankle.'],
    ],
  }),
  make({
    id: 'red-panda', name: 'Red Panda', latin: 'Ailurus fulgens', iucn: 'EN', group: 'Mammal',
    habitat: 'Mountain forest', range: 'Eastern Himalayas, southwest China', size: '50–65 cm body', colors: ['#8C3B1F', '#A8512B'],
    lessons: [
      ['Not a bear, not a raccoon', 'Red pandas were named before giant pandas, but the two are not close relatives. The red panda is the only living member of its own family. It spends much of its life in trees in cool mountain forests.'],
      ['Built for branches', 'Red pandas have an extended wrist bone that works like an extra thumb for gripping bamboo. Flexible ankles let them climb down trees headfirst. A thick, ringed tail helps with balance and doubles as a blanket.', 'What fills most of a red panda’s menu?', 'Bamboo, mostly the leaves and shoots. It is low in energy, so they eat a lot of it.'],
      ['Forests in pieces', 'Red pandas are endangered. Roads, farms and logging split their forest into small patches, and poaching adds more pressure. Community forest guardians in Nepal help monitor them and replant bamboo.'],
    ],
    quiz: [
      ['Which animal is the red panda’s closest family?', 'None. It has its own family.', 'Giant pandas and bears', 'Foxes and wolves', 'Lemurs and monkeys', 'It is the only living member of the family Ailuridae.'],
      ['What does its “false thumb” help it do?', 'Grip bamboo', 'Dig burrows', 'Swim faster', 'Catch insects', 'An extended wrist bone helps it hold bamboo.'],
      ['What can red pandas do on a tree trunk?', 'Climb down headfirst', 'Glide to the ground', 'Hang by their tail', 'Sleep upside down', 'Flexible ankles let them descend headfirst.'],
    ],
  }),
  make({
    id: 'snow-leopard', name: 'Snow Leopard', latin: 'Panthera uncia', iucn: 'VU', group: 'Mammal',
    habitat: 'High mountains', range: 'Central & South Asia', size: '1–1.3 m body', colors: ['#4C5A66', '#66788A'],
    lessons: [
      ['Ghost of the mountains', 'Snow leopards live on steep, rocky slopes across the high mountains of Asia. Their smoky, spotted fur blends into stone so well that people who live beside them may rarely see one.'],
      ['Equipped for cold and cliffs', 'Wide, furry paws spread the cat’s weight on snow. Powerful back legs help it make long leaps between ledges. The tail is nearly as long as the body: it helps with balance and wraps around the cat for warmth.', 'Can a snow leopard roar?', 'No. It makes other sounds, including a soft puffing noise called a chuff or prusten.'],
      ['Living beside herders', 'When wild sheep and goats are scarce, snow leopards may take livestock, and herders can lose income. Programs that build safer corrals or insure animals reduce killings of cats in response. The species is Vulnerable.'],
    ],
    quiz: [
      ['What does the long tail help with?', 'Balance and warmth', 'Swimming in lakes', 'Digging for food', 'Calling to its cubs', 'It balances the cat and wraps around it in the cold.'],
      ['Which sound can a snow leopard NOT make?', 'A roar', 'A growl', 'A hiss', 'A chuff', 'Unlike lions and tigers, snow leopards don’t roar.'],
      ['How do safer corrals help snow leopards?', 'Fewer livestock attacks', 'More wild goats', 'Warmer winters', 'Better camouflage', 'Protecting livestock lowers conflict with herders.'],
    ],
  }),
  make({
    id: 'aye-aye', name: 'Aye-aye', latin: 'Daubentonia madagascariensis', iucn: 'EN', group: 'Mammal',
    habitat: 'Forest', range: 'Madagascar', size: '~40 cm body', colors: ['#3D3A45', '#5A5566'],
    lessons: [
      ['A lemur like no other', 'The aye-aye looks like parts of several animals: bat-like ears, rodent-like teeth and a bushy tail. It is a lemur, and the largest primate active at night. It lives only in Madagascar.'],
      ['The tapping finger', 'An aye-aye taps on wood with a very thin middle finger and listens for hollow tunnels made by grubs. It gnaws a hole with front teeth that never stop growing, then hooks the grub out with the same finger.', 'Which bird finds food in a similar way?', 'A woodpecker. Madagascar has no woodpeckers, and the aye-aye does a similar job.'],
      ['Unfairly feared', 'In some places people believe an aye-aye brings bad luck and kill it on sight. Loss of forest is another major threat. The species is endangered, so education and forest protection both matter.'],
    ],
    quiz: [
      ['What kind of animal is an aye-aye?', 'A lemur', 'A bat', 'A squirrel', 'A sloth', 'Aye-ayes are lemurs, which are primates.'],
      ['How does it find grubs in wood?', 'By tapping and listening', 'By following ant trails', 'By sniffing for sap', 'By watching birds', 'It taps with a thin finger and listens for hollows.'],
      ['What is special about its front teeth?', 'They never stop growing', 'They contain venom', 'They glow in the dark', 'They fall out each year', 'Like a rodent’s, they keep growing as they wear down.'],
    ],
  }),
  make({
    id: 'naked-mole-rat', name: 'Naked Mole-rat', latin: 'Heterocephalus glaber', iucn: 'LC', group: 'Mammal',
    habitat: 'Underground tunnels', range: 'East Africa', size: '~8–10 cm', colors: ['#8A5148', '#A5665A'],
    sources: ['https://www.pbs.org/newshour/science/naked-mole-rats-can-survive-18-minutes-without-oxygen-heres', 'https://www.npr.org/sections/health-shots/2019/08/21/751532220/naked-and-unafraid-6-wild-facts-about-naked-mole-rats'],
    lessons: [
      ['A rodent with a queen', 'Naked mole-rats live in underground colonies that can hold hundreds of animals. One queen has the young while others dig, find food, guard the tunnels and care for the pups. It is a system more often linked with ants and bees.'],
      ['Surviving without oxygen', 'Tunnels can get stuffy. In lab tests, naked mole-rats survived with no oxygen at all by passing out and switching their cells to run on fructose. When oxygen came back, so did they, with no obvious harm.', 'Guess: how long did they last with no oxygen?', 'A mouse in the same conditions died in about 20 seconds.', '18 min'],
      ['The long-lived rodent', 'Most small rodents live only a few years. Naked mole-rats can live past 30, and they rarely get cancer. Scientists study them to learn about healthy aging. The species is listed as Least Concern.'],
    ],
    quiz: [
      ['Who has the pups in a naked mole-rat colony?', 'One queen', 'Every female', 'The oldest worker', 'Pairs that take turns', 'A single queen breeds while others do the work.'],
      ['How long did they survive without oxygen in tests?', 'About 18 minutes', 'About 18 seconds', 'About 3 minutes', 'About 5 hours', 'They passed out, then recovered when oxygen returned.'],
      ['How long can naked mole-rats live?', 'Over 30 years', 'About 2 years', 'About 8 years', 'Over 90 years', 'That is remarkable for such a small rodent.'],
    ],
  }),
  make({
    id: 'narwhal', name: 'Narwhal', latin: 'Monodon monoceros', iucn: 'LC', group: 'Mammal',
    habitat: 'Arctic seas', range: 'Canada, Greenland, Norway, Russia', size: '4–5.5 m', colors: ['#2F5168', '#46718C'],
    lessons: [
      ['Unicorn of the sea', 'The narwhal is a whale of the high Arctic. Its famous “horn” is a tooth: usually the left canine, growing in a spiral straight through the upper lip. Most males have one, and some females do too.'],
      ['A tusk that can feel', 'The tusk has millions of nerve endings connected to the outside, so it can sense changes in the water. Drone video has also shown narwhals tapping fish with the tusk before eating them.', 'Guess: how long can the tusk grow?', 'That is longer than most people are tall.', '~3 m'],
      ['Tied to the ice', 'Narwhals spend winter in deep water covered by shifting ice, breathing at small cracks. Warming seas, more ships and underwater noise are changing that quiet world. The species is Least Concern, but some groups are shrinking.'],
    ],
    quiz: [
      ['What is a narwhal’s tusk?', 'A tooth', 'A horn', 'A bone in its nose', 'Hardened skin', 'It is a canine tooth that grows in a spiral.'],
      ['Where do narwhals live?', 'Arctic waters', 'Antarctic waters', 'Coral reefs', 'The Mediterranean', 'They live in the high Arctic all year.'],
      ['What have narwhals been filmed doing with the tusk?', 'Tapping fish', 'Digging in sand', 'Breaking shells', 'Carrying seaweed', 'Drone footage showed them tapping fish before eating.'],
    ],
  }),
  make({
    id: 'sea-otter', name: 'Sea Otter', latin: 'Enhydra lutris', iucn: 'EN', group: 'Mammal',
    habitat: 'Kelp forests & coasts', range: 'North Pacific coasts', size: '1–1.5 m', colors: ['#27596B', '#3A7A8C'],
    lessons: [
      ['The ocean’s fluffiest swimmer', 'Sea otters have the thickest fur of any animal, because they don’t have the layer of blubber that whales and seals rely on. They groom constantly to keep air trapped in the fur, which keeps them warm and helps them float.', 'Guess: how many hairs per square inch?', 'You have roughly 100,000 on your whole head.', 'Up to 1 million'],
      ['A toolbox under one arm', 'Sea otters float on their backs and smash shellfish against rocks. They are among the few mammals known to use tools, and they can tuck food or a favorite rock into loose skin under the arm.'],
      ['Guardians of the kelp', 'Sea urchins eat kelp, and sea otters eat urchins. Where otters return, underwater forests can recover. Hunters nearly wiped otters out for fur, and oil spills remain a serious danger. The species is endangered.'],
    ],
    quiz: [
      ['How do sea otters stay warm?', 'Very thick fur', 'A layer of blubber', 'Warm ocean currents', 'Huddling on beaches', 'They lack blubber, so dense fur does the job.'],
      ['How do sea otters help kelp forests?', 'They eat sea urchins', 'They plant kelp', 'They chase away fish', 'They clean the water', 'Fewer urchins means more kelp survives.'],
      ['What do sea otters use to open shells?', 'Rocks', 'Driftwood', 'Their tail', 'Other shells only', 'They pound shellfish against rocks.'],
    ],
  }),
  make({
    id: 'african-elephant', name: 'African Savanna Elephant', latin: 'Loxodonta africana', iucn: 'EN', group: 'Mammal',
    habitat: 'Savanna', range: 'Sub-Saharan Africa', size: '3–4 m at shoulder', colors: ['#5C5648', '#7B735F'],
    lessons: [
      ['The largest land animal', 'Adult males can weigh over 6 tonnes. Elephants live in close family groups led by an older female, the matriarch. Her memory of water and food can help the family through a drought.'],
      ['One nose, many jobs', 'An elephant’s trunk is its nose and upper lip joined together. It has no bones, but tens of thousands of muscle parts. It can lift a log, pick up a single berry, spray water or comfort a calf.', 'How can elephants talk over long distances?', 'With rumbles too low for people to hear. The sound can carry for kilometers.'],
      ['Space to roam', 'Elephants spread seeds, dig for water and open up paths that other animals use. Ivory poaching and shrinking habitat have made them endangered. In some areas, beehive fences help keep elephants away from crops without hurting them.'],
    ],
    quiz: [
      ['Who usually leads an elephant family?', 'An older female', 'The largest male', 'The youngest adult', 'Nobody leads', 'The matriarch guides her family group.'],
      ['How many bones are in an elephant’s trunk?', 'None', '12', '150', 'Over 1,000', 'The trunk is muscle, with no bones.'],
      ['How can beehive fences help?', 'Elephants avoid bees', 'Bees feed elephants', 'Honey attracts lions', 'Bees repair fences', 'They protect crops, so conflict with farmers drops.'],
    ],
  }),
  make({
    id: 'giant-anteater', name: 'Giant Anteater', latin: 'Myrmecophaga tridactyla', iucn: 'VU', group: 'Mammal',
    habitat: 'Grassland & forest', range: 'Central & South America', size: '~2 m with tail', colors: ['#4A4238', '#6B5F50'],
    lessons: [
      ['A living vacuum cleaner', 'The giant anteater has a tube-shaped snout, no teeth and a tail like a broom. Its closest relatives are other anteaters and the sloths. It walks on its knuckles to keep its claws sharp.'],
      ['The two-foot tongue', 'Its sticky tongue can reach about 60 cm and flick in and out up to around 150 times a minute. It feeds at each nest only briefly, leaving before soldier ants attack and leaving the colony able to recover.', 'Guess: how many insects can it eat in a day?', 'Mostly ants and termites, a little from many different nests.', '~30,000'],
      ['Slow roads, safer anteaters', 'Fires, lost grassland and traffic are major threats. Females raise one pup at a time and carry it on their back, so numbers recover slowly. The species is Vulnerable.'],
    ],
    quiz: [
      ['Which animals are closely related to anteaters?', 'Sloths', 'Elephants', 'Badgers', 'Pangolins', 'Sloths and anteaters belong to the same order.'],
      ['Why does it leave an ant nest quickly?', 'Soldier ants attack', 'It gets full at once', 'The ants taste bad', 'Its tongue dries out', 'Short visits avoid stings and spare the colony.'],
      ['How does a giant anteater walk?', 'On its knuckles', 'On its toes', 'On its hind legs', 'On flat front palms', 'This protects its long claws.'],
    ],
  }),
  make({
    id: 'saiga', name: 'Saiga', latin: 'Saiga tatarica', iucn: 'NT', group: 'Mammal',
    habitat: 'Dry grassland', range: 'Central Asia', size: '60–80 cm at shoulder', colors: ['#7D6238', '#977A4A'],
    sources: ['https://www.nationalgeographic.com/animals/article/saiga-antelope-threatened-conservation-success', 'https://www.fauna-flora.org/saiga'],
    lessons: [
      ['The antelope with the big nose', 'Saigas have lived on the grasslands of Eurasia since the Ice Age, alongside mammoths. Today well over 90 percent of them live in Kazakhstan. They travel in large herds across open steppe.'],
      ['A built-in air filter', 'That floppy nose is thought to filter dust in summer and warm the freezing air in winter. Males also use it to make loud nasal calls, which may show off their size to females.'],
      ['A stunning comeback', 'In 2015, disease killed more than 200,000 saigas within weeks, over half the species. Better protection and fast breeding turned things around. In 2023 the saiga moved from Critically Endangered to Near Threatened.', 'Guess: how many saigas were counted in 2023?', 'In the early 2000s only tens of thousands were left.', '1.9 million'],
    ],
    quiz: [
      ['What is the saiga’s nose thought to do?', 'Filter and warm air', 'Store water', 'Dig up roots', 'Find salt', 'It copes with dust in summer and cold in winter.'],
      ['Where do most saigas live today?', 'Kazakhstan', 'Kenya', 'India', 'Canada', 'Over 90 percent live in Kazakhstan.'],
      ['What happened to saigas in 2015?', 'A disease killed over half', 'They were moved to zoos', 'They crossed into Africa', 'Their numbers doubled', 'More than 200,000 died, but the species recovered.'],
    ],
  }),
  make({
    id: 'virginia-opossum', name: 'Virginia Opossum', latin: 'Didelphis virginiana', iucn: 'LC', group: 'Mammal', nearby: true,
    habitat: 'Woods, farms & towns', range: 'North & Central America', size: '35–50 cm body', colors: ['#565A60', '#74797F'],
    lessons: [
      ['North America’s pouched mammal', 'The Virginia opossum is the only marsupial native north of Mexico. Its young are born about the size of a honeybee, crawl to the mother’s pouch and keep growing there. Later they ride on her back.'],
      ['The great pretender', 'When an opossum is badly frightened, it can collapse, drool and smell terrible. It isn’t acting on purpose: the reaction is involuntary, and it can last from minutes to hours. Many predators lose interest.', 'Do opossums hang by their tails to sleep?', 'No. The tail can grip branches and carry leaves, but adults are too heavy to sleep that way.'],
      ['A useful neighbor', 'Opossums eat almost anything: fruit, insects, snails, dead animals. That makes them helpful cleaners. They rarely carry rabies. If you see one at night, give it space and it will move along.'],
    ],
    quiz: [
      ['What kind of mammal is an opossum?', 'A marsupial', 'A rodent', 'A small cat', 'A type of bat', 'Its young develop in a pouch, like a kangaroo’s.'],
      ['Why does an opossum “play dead”?', 'It’s an automatic reaction', 'It wants to play', 'It is usually ill', 'It is falling asleep', 'Extreme fear triggers it. The animal doesn’t choose it.'],
      ['Where do baby opossums ride after leaving the pouch?', 'On their mother’s back', 'In their father’s pouch', 'On her tail tip', 'In a leaf nest she drags', 'They cling to her fur as she moves around.'],
    ],
  }),
  make({
    id: 'vaquita', name: 'Vaquita', latin: 'Phocoena sinus', iucn: 'CR', group: 'Mammal',
    habitat: 'Shallow sea', range: 'Upper Gulf of California, Mexico', size: 'Up to 1.5 m', colors: ['#3B4F5E', '#58707F'],
    sources: ['https://www.worldwildlife.org/resources/facts/the-vaquita-5-facts-about-the-most-endangered-marine-mammal/', 'https://www.seafoodsource.com/news/environment-sustainability/latest-survey-shows-slight-increase-in-critically-endangered-vaquita-population', 'https://iucn-csg.org/joint-visual-and-acoustic-survey-finds-vaquitas-surviving-and-reproducing-mostly-in-and-near-the-sanctuary/'],
    lessons: [
      ['The smallest porpoise', 'The vaquita lives in one small part of Mexico’s Gulf of California and nowhere else. It has dark rings around its eyes and dark lips, as if it were smiling. Its name means “little cow” in Spanish.'],
      ['Seen mostly by sound', 'Vaquitas are shy and hard to spot. They find their way with clicks far too high for people to hear. Scientists place underwater recorders that pick up those clicks and show where the animals are.'],
      ['The rarest marine mammal', 'In 1997 there were about 570. Gillnets set for other sea life trap and drown them. The good news is that recent surveys still find calves, so the last few are breeding. Keeping nets out of their home is the key step.', 'About how many were seen in the 2025 survey?', 'It is the lowest number of any marine mammal, but it has been fairly steady lately.', '7–10'],
    ],
    quiz: [
      ['What is the main threat to vaquitas?', 'Gillnets', 'Sharks', 'Cold water', 'Boat noise', 'They get trapped in nets meant for other animals.'],
      ['Where do vaquitas live?', 'The Gulf of California', 'The Caribbean Sea', 'The Gulf of Alaska', 'The Red Sea', 'They live only in the upper Gulf of California, Mexico.'],
      ['How do scientists track vaquitas?', 'Recording their clicks', 'Following their footprints', 'Counting their nests', 'Tracking their songs by ear', 'Underwater recorders pick up high-pitched clicks.'],
    ],
  }),
  make({
    id: 'sperm-whale', name: 'Sperm Whale', latin: 'Physeter macrocephalus', iucn: 'VU', group: 'Mammal',
    habitat: 'Deep ocean', range: 'Oceans worldwide', size: '11–18 m', colors: ['#2B3F52', '#3F5C75'],
    lessons: [
      ['The biggest toothed predator', 'Sperm whales are the largest animals with teeth. That huge square head makes up about a third of the body and holds the largest brain of any animal, around 8 kilograms.'],
      ['Clicks in the dark', 'A sperm whale can dive more than a kilometer for squid, holding its breath for about an hour. In the black water it hunts with some of the loudest clicks made by any animal and listens for the echoes.', 'Do sperm whales have dialects?', 'Yes. Family groups share patterns of clicks called codas, and different clans use different ones.'],
      ['After the whalers', 'Whaling killed hundreds of thousands of sperm whales, mostly for the oil in their heads. Commercial whaling is now largely banned. Ship strikes, nets, plastic and noise still cause harm. The species is Vulnerable.'],
    ],
    quiz: [
      ['What is record-breaking about the sperm whale?', 'It has the largest brain', 'It is the fastest whale', 'It is the smallest whale', 'It lives the longest', 'Its brain weighs around 8 kilograms.'],
      ['What are sperm whale “codas”?', 'Patterns of clicks', 'Family names', 'Deep breaths', 'Baby whales', 'Groups share codas a bit like dialects.'],
      ['What do sperm whales mostly hunt?', 'Squid', 'Penguins', 'Kelp', 'Krill', 'They dive deep for squid.'],
    ],
  }),
];
