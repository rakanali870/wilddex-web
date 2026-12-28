import { make } from './make';

export const birds = [
  make({
    id: 'kakapo', name: 'Kākāpō', latin: 'Strigops habroptilus', iucn: 'CR', group: 'Bird',
    habitat: 'Island forest', range: 'New Zealand', size: '~60 cm', colors: ['#3F6B2E', '#55803E'],
    sources: ['https://www.doc.govt.nz/news/media-releases/2026-media-releases/kakapo-population-reaches-new-milestone/', 'https://blog.doc.govt.nz/2025/06/27/kakapo-breeding-season-2026/'],
    lessons: [
      ['The parrot that can’t fly', 'The kākāpō is the world’s heaviest parrot and the only one that can’t fly. It is active at night, climbs well, and uses its short wings for balance and to soften jumps from trees.'],
      ['A boom you can feel', 'In breeding years, males dig bowls in the ground and make deep booming calls that carry for kilometers. Breeding depends on rimu trees: the birds nest mainly in years when there is plenty of rimu fruit.', 'How often do kākāpō breed?', 'Only every two to four years, which is one reason recovery takes patience.'],
      ['Back from 51 birds', 'Introduced cats, rats and stoats nearly wiped kākāpō out. In 1995 only 51 were known. Rangers moved the birds to predator-free islands and watch over the nests. The 2026 breeding season was the biggest on record.', 'Guess: how many were there in September 2026?', 'Ninety chicks joined the official count that year.', '325'],
    ],
    quiz: [
      ['What can’t a kākāpō do?', 'Fly', 'Climb', 'Walk', 'Call', 'It is the world’s only flightless parrot.'],
      ['What does kākāpō breeding depend on?', 'Rimu fruit', 'Full moons', 'Heavy snow', 'Ocean tides', 'They nest mainly when rimu trees fruit heavily.'],
      ['How many kākāpō were known in 1995?', '51', '5', '510', '5,100', 'Careful work took them from 51 to 325 by 2026.'],
    ],
  }),
  make({
    id: 'shoebill', name: 'Shoebill', latin: 'Balaeniceps rex', iucn: 'VU', group: 'Bird',
    habitat: 'Swamps', range: 'East-central Africa', size: '1.1–1.4 m tall', colors: ['#44566B', '#5D7288'],
    lessons: [
      ['A bird with a boot for a beak', 'The shoebill stands as tall as a young child, with a massive hooked bill shaped like a wooden shoe. It looks like a stork, but it is probably closer to pelicans.'],
      ['The art of standing still', 'A shoebill can stand frozen in a swamp for a very long time. When a lungfish comes up for air, the bird falls forward with its whole body and grabs the fish in its bill.', 'How do shoebills greet each other?', 'They clatter their bills, making a sound often compared to a machine gun.'],
      ['Swamp specialist', 'Shoebills need large, quiet swamps. Drainage, fires, disturbance at nests and capture for the live bird trade have left only a few thousand. The species is Vulnerable.'],
    ],
    quiz: [
      ['How does a shoebill hunt?', 'It stands still, then strikes', 'It chases fish by swimming', 'It dives from high up', 'It digs in dry soil', 'Patience, then a sudden lunge.'],
      ['Which birds may be its closest relatives?', 'Pelicans', 'Parrots', 'Chickens', 'Penguins', 'Studies place it near pelicans, not true storks.'],
      ['What sound do shoebills make to greet others?', 'Bill clattering', 'A soft whistle', 'A long song', 'A dog-like bark', 'They rattle their bills loudly.'],
    ],
  }),
  make({
    id: 'emperor-penguin', name: 'Emperor Penguin', latin: 'Aptenodytes forsteri', iucn: 'EN', group: 'Bird',
    habitat: 'Sea ice', range: 'Antarctica', size: '1.1–1.2 m tall', colors: ['#27496B', '#3D6A93'],
    sources: ['https://iucn.org/press-release/202604/emperor-penguin-and-antarctic-fur-seal-now-endangered-due-climate-change-iucn', 'https://news.mongabay.com/short-article/2026/04/emperor-penguins-are-now-endangered-amid-climate-change-and-melting-ice/'],
    lessons: [
      ['The largest penguin', 'Emperor penguins breed during the Antarctic winter, in some of the coldest conditions on Earth. The female lays one egg, passes it to the male, and heads to sea to feed.'],
      ['Dads on ice', 'Each male balances the egg on his feet under a warm fold of skin for about two months without eating. Thousands of males huddle together, slowly shuffling so that each gets a turn in the warm middle.', 'How deep can an emperor penguin dive?', 'It is the deepest diver of any bird.', 'Over 500 m'],
      ['Now Endangered', 'Chicks need solid sea ice until they grow waterproof feathers. When ice breaks up early, whole colonies can lose their chicks. In April 2026 the species moved to Endangered, because its numbers could halve by the 2080s.'],
    ],
    quiz: [
      ['Who keeps the egg warm through winter?', 'The male', 'The female', 'An older chick', 'A neighbor', 'He balances it on his feet for about two months.'],
      ['Why is early ice break-up dangerous?', 'Chicks aren’t waterproof yet', 'Adults can’t swim', 'Eggs get too warm', 'Fish leave the ocean', 'Young chicks can’t survive in the water.'],
      ['What changed for this species in 2026?', 'It became Endangered', 'It was found in the Arctic', 'It became Least Concern', 'It stopped breeding', 'Shrinking sea ice drove the change.'],
    ],
  }),
  make({
    id: 'hummingbird', name: 'Ruby-throated Hummingbird', latin: 'Archilochus colubris', iucn: 'LC', group: 'Bird', nearby: true,
    habitat: 'Gardens & woodland edges', range: 'Eastern North America, Central America', size: '7–9 cm', colors: ['#1F6B4E', '#2F8264'],
    lessons: [
      ['A jewel that weighs a coin', 'This is the only hummingbird that breeds in the eastern United States. It weighs about 3 grams, close to a penny. The male’s red throat can look black until light hits it at the right angle.'],
      ['A helicopter with feathers', 'Hummingbirds can hover and even fly backwards. They beat their wings about 50 times a second. At night they can drop into torpor, a deep rest that saves energy until morning.', 'Guess: how far can it fly nonstop over the Gulf of Mexico?', 'Many cross in a single trip, after storing up fat.', '~800 km'],
      ['How to help', 'Native flowers such as trumpet honeysuckle and cardinal flower feed hummingbirds. If you use a feeder, mix one part white sugar with four parts water, skip the red dye, and clean it often.'],
    ],
    quiz: [
      ['What can hummingbirds do that most birds can’t?', 'Fly backwards', 'Sing at night', 'Swim underwater', 'Walk upside down', 'Their wings give lift in both directions.'],
      ['What is torpor?', 'A deep, energy-saving rest', 'A courtship dance', 'A type of nectar', 'A warning call', 'It helps them get through the night.'],
      ['What is a good feeder mix?', '1 part sugar, 4 parts water', 'Honey and red dye', 'Equal sugar and milk', 'Plain juice', 'Plain white sugar and water is all they need.'],
    ],
  }),
  make({
    id: 'barn-owl', name: 'American Barn Owl', latin: 'Tyto furcata', iucn: 'LC', group: 'Bird', nearby: true,
    habitat: 'Fields & old barns', range: 'The Americas', size: '32–40 cm', colors: ['#7A5C33', '#94713F'],
    lessons: [
      ['The heart-faced hunter', 'Barn owls have pale, heart-shaped faces and dark eyes. They nest in hollow trees, barns and nest boxes. They don’t hoot. Instead, they make a long, rasping scream.'],
      ['Hearing in the dark', 'The flat face works like a dish that gathers sound. One ear opening sits higher than the other, so sounds reach them slightly differently. That lets a barn owl catch a mouse in total darkness.', 'Why is its flight so quiet?', 'Comb-like edges and velvety surfaces on its feathers soften the sound of moving air.'],
      ['The farmer’s friend', 'A family of barn owls can eat over a thousand rodents in a year. Losing open fields and old buildings is a problem in some states. Nest boxes and avoiding rodent poison both help.'],
    ],
    quiz: [
      ['How can a barn owl hunt in total darkness?', 'With its hearing', 'With its smell', 'With glowing eyes', 'With heat sensors', 'Uneven ears help it pinpoint sounds.'],
      ['What sound does a barn owl make?', 'A rasping scream', 'A classic hoot', 'A soft coo', 'A sharp whistle', 'Barn owls scream and hiss instead of hooting.'],
      ['How can people help barn owls?', 'Put up nest boxes', 'Use rodent poison', 'Add bright lights', 'Feed them bread', 'Boxes replace lost nest sites. Poison can harm owls.'],
    ],
  }),
  make({
    id: 'peregrine-falcon', name: 'Peregrine Falcon', latin: 'Falco peregrinus', iucn: 'LC', group: 'Bird', nearby: true,
    habitat: 'Cliffs, coasts & cities', range: 'Every continent except Antarctica', size: '36–58 cm', colors: ['#38485A', '#526780'],
    lessons: [
      ['A falcon for every continent', 'Peregrines live on every continent except Antarctica. They nest on cliff ledges, and also on tall buildings and bridges, where city pigeons make easy meals.'],
      ['Perhaps the fastest animal', 'A peregrine climbs high, folds its wings and drops onto a flying bird. This dive is called a stoop. Its body shape cuts through air, and small bony cones in its nostrils may help it breathe at speed.', 'Guess: how fast can it dive?', 'Some sources report more than 320 km/h, but others say 184 km/h is the highest speed reliably measured by radar.', '184 km/h or more'],
      ['Saved by science', 'By the mid-1900s the pesticide DDT had thinned the shells of peregrine eggs, and the birds vanished from the eastern US. After DDT was banned there in 1972, captive breeding and releases brought them back.'],
    ],
    quiz: [
      ['What is a peregrine’s high-speed dive called?', 'A stoop', 'A swoop', 'A sprint', 'A glide', 'It folds its wings and drops onto a flying bird.'],
      ['How did DDT harm peregrines?', 'It thinned their eggshells', 'It bleached their feathers', 'It blocked their hearing', 'It stopped migration', 'Thin shells broke before chicks could hatch.'],
      ['Why do peregrines do well in cities?', 'Tall ledges and pigeons', 'Warm sidewalks', 'Bird feeders', 'Fewer other birds', 'Buildings act like cliffs, and prey is plentiful.'],
    ],
  }),
  make({
    id: 'osprey', name: 'Osprey', latin: 'Pandion haliaetus', iucn: 'LC', group: 'Bird', nearby: true,
    habitat: 'Rivers, lakes & coasts', range: 'Worldwide', size: '50–60 cm', colors: ['#2E5F75', '#447C95'],
    lessons: [
      ['The fish hawk', 'Ospreys eat almost nothing but live fish. They build large stick nests near water, often on platforms and channel markers. The Chesapeake Bay is home to one of the largest osprey populations in the world.'],
      ['Feet-first fishing', 'An osprey hovers, then plunges feet first. An outer toe can swing backward, so two toes grip each side of a slippery fish, and spiny pads add traction. It carries the fish facing forward, which cuts drag.', 'What happens to an osprey’s nostrils underwater?', 'They can close, which keeps water out during a dive.'],
      ['A recovery to protect', 'Like peregrines, ospreys dropped sharply because of DDT and recovered after the ban. In parts of the Chesapeake, scientists have recently recorded too few surviving chicks and are studying whether they are getting enough fish.'],
    ],
    quiz: [
      ['What do ospreys eat?', 'Mostly live fish', 'Mostly rabbits', 'Seeds and berries', 'Other birds', 'Fish make up nearly all of the diet.'],
      ['How does an osprey carry a fish?', 'Facing forward', 'Tail first', 'In its beak', 'Crosswise', 'Pointing it forward reduces drag.'],
      ['What helps it grip slippery fish?', 'Spiny pads and a toe that turns', 'Sticky feathers', 'Hooks on its wings', 'A saw-like beak', 'Its feet are built for holding fish.'],
    ],
  }),
  make({
    id: 'common-raven', name: 'Common Raven', latin: 'Corvus corax', iucn: 'LC', group: 'Bird', nearby: true,
    habitat: 'Mountains, forest & desert', range: 'Northern Hemisphere', size: '55–70 cm', colors: ['#2B2F3D', '#454B5F'],
    lessons: [
      ['Bigger than a crow', 'Ravens are the largest songbirds. To tell one from a crow, look for a wedge-shaped tail, a shaggy throat and a thick bill, and listen for a deep croak instead of a caw.'],
      ['A thinking bird', 'Ravens solve puzzles, hide food and watch who is watching. In experiments, some chose a tool and saved it to use later, a kind of planning once thought to belong mainly to apes and people.', 'Do ravens play?', 'Yes. They slide down snow, roll in midair, and drop and catch sticks.'],
      ['At home almost anywhere', 'Ravens live from Arctic coasts to deserts. They disappeared from much of the eastern US as forests were cut, and have been returning. The species is Least Concern.'],
    ],
    quiz: [
      ['Which clue points to a raven, not a crow?', 'A wedge-shaped tail', 'A black body', 'Two legs', 'A short, thin bill', 'Crows have a more fan-shaped tail.'],
      ['What did ravens do in planning tests?', 'Saved a tool for later', 'Drew simple shapes', 'Counted to fifty', 'Built a cage', 'They picked a useful tool and kept it.'],
      ['What kind of bird is a raven?', 'A songbird', 'A hawk', 'A gull', 'A vulture', 'It is the largest of the songbirds.'],
    ],
  }),
  make({
    id: 'bar-headed-goose', name: 'Bar-headed Goose', latin: 'Anser indicus', iucn: 'LC', group: 'Bird',
    habitat: 'Mountain lakes & wetlands', range: 'Central & South Asia', size: '68–78 cm', colors: ['#5B6474', '#768193'],
    sources: ['https://pubs.usgs.gov/publication/70124928', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4346704'],
    lessons: [
      ['The goose that crosses the Himalayas', 'Bar-headed geese nest by lakes in Central Asia and spend winter in South Asia. Between the two stand the highest mountains on Earth. They are named for the two dark bars on the back of a white head.'],
      ['Breathing thin air', 'At 5,500 meters there is about half as much oxygen as at sea level. These geese have large lungs and blood that holds oxygen extra tightly, so they can keep flapping where a person would struggle to walk.', 'What is the highest a tracked goose has flown?', 'That was one bird. Most of the time they stay much lower and follow the valleys.', '7,290 m'],
      ['Smart about effort', 'Tracking showed that the geese don’t just fly high and stay there. They hug the ground, rising and falling with the mountains, because flying in thicker air takes less work. The species is Least Concern.'],
    ],
    quiz: [
      ['What do bar-headed geese fly across?', 'The Himalayas', 'The Andes', 'The Rockies', 'The Alps', 'They cross between Central and South Asia.'],
      ['What helps them in thin air?', 'Blood that holds oxygen tightly', 'Extra-thick feathers', 'Hollow feet', 'Holding their breath', 'Large lungs help too.'],
      ['Why do they follow the shape of the land?', 'Thicker air takes less work', 'They fear heights', 'They look for fish', 'They sleep in valleys', 'Staying low saves energy.'],
    ],
  }),
  make({
    id: 'greater-flamingo', name: 'Greater Flamingo', latin: 'Phoenicopterus roseus', iucn: 'LC', group: 'Bird',
    habitat: 'Salty lagoons', range: 'Africa, southern Europe, South Asia', size: '1.1–1.5 m tall', colors: ['#A34A63', '#BC6079'],
    lessons: [
      ['Pink by diet', 'Flamingo chicks hatch gray or white. The pink comes from pigments in the shrimp and algae they eat. Birds that eat fewer of those pigments fade.'],
      ['Eating upside down', 'A flamingo feeds with its head upside down. It pumps water through comb-like plates in its bent bill and traps tiny food, a little like some whales do.', 'Is standing on one leg tiring?', 'Probably not. The leg can lock into a stable position that needs very little muscle effort.'],
      ['Crowds and mud towers', 'Flamingos nest in huge colonies, building small mud towers for a single egg. Both parents feed the chick a red liquid called crop milk. The species is Least Concern but depends on a small number of wetlands.'],
    ],
    quiz: [
      ['Why are flamingos pink?', 'Pigments in their food', 'Sunburn', 'They are born pink', 'Pink mud', 'Shrimp and algae contain the pigments.'],
      ['How does a flamingo hold its head to feed?', 'Upside down', 'Straight up', 'Tilted sideways', 'Tucked under a wing', 'Its bent bill works as a filter that way.'],
      ['What are flamingo nests made of?', 'Mud', 'Feathers', 'Stones', 'Seaweed', 'They build small mud towers for one egg.'],
    ],
  }),
];
