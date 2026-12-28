import type { Summary } from './types';

export const birds: Record<string, Summary> = {
  kakapo: {
    cards: [
      { topic: 'body', title: 'Small wings on a heavy parrot', text: 'Compared with body size, kākāpō wings are the smallest of any parrot, with short, rounded feathers. Males average about 2 kg and females 1.5 kg, though males can reach 4 kg. The bird has an owl-like face and a waddling walk. It is possibly the longest-lived bird species, with a life of 60 to 90 years.' },
      { topic: 'food', title: 'A plant eater with a grinding beak', text: 'Kākāpō eat no animals. Their menu includes green shoots, leaf buds, roots, tubers (swollen underground parts), seeds, nuts, berries and other fruit. They also take pollen, moss, fungi and even tree bark. The beak is shaped to grind food finely. That may be why the gizzard, a part of the stomach that grinds food, is very small for a bird this size.' },
      { topic: 'behavior', title: 'Night walkers that climb to treetops', text: 'Kākāpō are mainly active at night. During the day they roost, or rest, under cover in trees or on the ground. After dark they move around their territories. Although they cannot fly, they are excellent climbers that can reach the tops of the tallest trees, often using their wings for balance.' },
      { topic: 'family', title: 'Males display and females choose', text: 'Kākāpō are the only parrot that breeds in a lek, a loose gathering where males compete for attention. Females listen to the displays and choose a mate by their quality. No pairs form, and the two meet only to mate. Hatching is a struggle: 61 percent of eggs fail, one result of inbreeding, or breeding among close relatives.' },
      { topic: 'home', title: 'Once widespread, now in protected refuges', text: 'Before people arrived, kākāpō lived throughout both main islands of New Zealand, in places such as tussock grassland, scrub and coastal areas. Today they live only on protected offshore islands and in a fenced sanctuary on the mainland. In the 1980s birds were moved to islands without predators, partly to avoid spreading harmful diseases.' },
      { topic: 'threats', title: 'Hunting, predators and disease', text: 'Numbers plunged after people arrived, because of hunting, predators and lost habitat. Predators, disease and poor hatching remain problems. Of 21 chicks hatched from 1981 to 1994, nine were killed by rats, or died and were then eaten by them. In 2019, a fungal disease called aspergillosis infected 21 birds on one island and led to nine deaths.' },
      { topic: 'people', title: 'From food and folklore to rescue', text: 'Māori hunted kākāpō for food and linked their irregular breeding to years of heavy fruit, crediting the bird with foretelling the future. In 1894 the government appointed Richard Henry to care for an island reserve, and he moved more than 200 birds there. Today rangers, scientists, volunteers and Māori communities work together, and each bird carries a radio transmitter.' },
    ],
    recap: ['Tiny wings, but a skilled climber that moves at night.', 'Eats only plant foods, mosses and fungi.', 'Males display, females choose, and many eggs fail.', 'Hunting, predators and disease have taken a heavy toll.', 'Protected refuges and close care support its recovery.'],
    sources: [
      { title: 'Wikipedia: Kākāpō', url: 'https://en.wikipedia.org/wiki/Kākāpō', checked: '2026-12-28' },
      { title: 'New Zealand Department of Conservation: Kākāpō', url: 'https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kakapo/', checked: '2026-12-28' },
      { title: 'New Zealand Department of Conservation: Kākāpō', url: 'https://www.doc.govt.nz/our-work/kakapo-recovery/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
  shoebill: {
    cards: [
      { topic: 'body', title: 'Tall, blue-gray and big footed', text: 'Shoebills are very tall birds, usually standing 110 to 140 cm. Their wings spread 230 to 260 cm and suit soaring. Adults are blue-gray, and males are larger than females. Very large feet likely help them stand on floating plants while hunting. The huge bill ends in a sharp hook.' },
      { topic: 'food', title: 'Fish and other swamp animals', text: 'Shoebills eat mostly fish, especially lungfish, catfish and others found in swamps. They also take frogs, water snakes, monitor lizards and young crocodiles. Sight is important when they hunt, and about 60 percent of strikes catch something. Water with little oxygen helps, because fish there must come up to breathe more often.' },
      { topic: 'behavior', title: 'A quiet bird that keeps to itself', text: 'Shoebills live and feed alone, though food shortages can bring them closer. They are usually silent. At the nest they clatter their bills, and adults may also give a cow-like moo. In flight the neck is pulled back, and they often soar above their territory by day. Some make seasonal moves as conditions change.' },
      { topic: 'family', title: 'Two parents on a floating nest', text: 'A breeding pair builds a nest of water plants, often on a floating platform. There are usually two eggs, which hatch after about 30 days. Both parents guard, shade and feed the young, and on hot days carry water in their bills to cool the eggs. Often only one chick survives.' },
      { topic: 'home', title: 'Swamps from South Sudan to Zambia', text: 'Shoebills live in freshwater swamps in central and East Africa. Strongholds include South Sudan, Uganda, western Tanzania and northern Zambia. Their range largely matches that of papyrus, a swamp plant, and lungfish. A breeding pair defends a large territory of a few square kilometers, unlike many wading birds that nest in crowded colonies.' },
      { topic: 'threats', title: 'Lost swamps, disturbance and capture', text: 'Habitat loss, disturbance, hunting and illegal capture are all adding to the decline of shoebills. Farming and cattle pasture have taken much habitat, fires destroy more, and some swamps in Sudan are being drained for a canal. Eggs and chicks are taken for food and trade, and demand from zoos is another concern. Adults have few natural predators, though nest raiders may take young.' },
      { topic: 'people', title: 'Folklore, birdwatchers and zoos', text: 'Shoebills are calm around people and attract wildlife watchers. Birdwatchers rank them among the most wanted birds in Africa, and river tours bring tourism money. Local folklore protects them, and people are taught to respect and even fear them. Shoebills are often kept in zoos, but breeding there is rarely reported.' },
    ],
    recap: ['A tall blue-gray wader with huge feet and a hooked bill.', 'Hunts fish and other swamp animals, usually alone.', 'Both parents care for the chicks on a plant nest.', 'Habitat loss, disturbance, hunting and capture threaten it.'],
    sources: [
      { title: 'Wikipedia: Shoebill', url: 'https://en.wikipedia.org/wiki/Shoebill', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Balaeniceps rex', url: 'https://animaldiversity.org/accounts/Balaeniceps_rex/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
  'emperor-penguin': {
    cards: [
      { topic: 'body', title: 'Built to hold heat and dive deep', text: 'Emperor penguins are the tallest and heaviest living penguins, weighing 22 to 45 kg. Black backs and heads contrast with white bellies and yellow to orange ear patches. Dense feathers and a layer of fat protect against cold. Their solid bones help them withstand the pressure of deep dives, and their heart rate slows to save oxygen.' },
      { topic: 'food', title: 'Fish first, with krill and squid', text: 'Emperor penguins catch their food in the ocean, mainly fish, shelled animals such as krill, and squid. Fish are usually the most important, especially the Antarctic silverfish, though the menu varies from one population to another. A rough, spiky tongue helps them hold slippery prey. Birds hunting together may coordinate when they dive and surface.' },
      { topic: 'behavior', title: 'Social birds that know voices', text: 'Emperor penguins are social both at the breeding colony and while hunting. They have no fixed nest site to mark where a partner or chick is, so they recognize each other by voice. Their calls use two pitches at once and differ from bird to bird more than in any other penguin. Chicks whistle to beg for food and contact parents.' },
      { topic: 'family', title: 'A long walk to start a family', text: 'Breeding begins as the Antarctic winter sets in, around March and April. Adults travel to their colonies, often walking 50 to 120 km from the edge of the sea ice. Courtship can last up to six weeks. A pair has one mate at a time, and partners spend most of the breeding season apart, finding each other again by calling.' },
      { topic: 'home', title: 'Coastal sea ice around Antarctica', text: 'Emperor penguins live around Antarctica and almost always breed on stable sea ice near the coast. Ice cliffs and icebergs often give their colonies some shelter from the wind, which may reach 144 km per hour. Air temperatures can fall to minus 40 degrees Celsius. From January to March, the birds spread out into the ocean.' },
      { topic: 'threats', title: 'Melting sea ice and hungry hunters', text: 'Loss and early break-up of sea ice, driven by climate change, is the main reason numbers are projected to halve by the 2080s. Natural predators add to the danger. Southern giant petrels, large seabirds, cause over a third of chick deaths in some colonies. In the water, killer whales and leopard seals can prey on emperor penguins.' },
      { topic: 'people', title: 'A subject for science and film', text: 'Scientists study emperor penguins to learn how bodies and behavior cope with extreme cold. In 1971, the American researcher Gerry Kooyman published results from recording devices attached to the birds, which transformed the study of how penguins hunt at sea. The 2005 French film released in English as March of the Penguins brought their breeding cycle to wide audiences.' },
    ],
    recap: ['The biggest living penguin, insulated by feathers and fat.', 'Hunts fish, krill and squid in the ocean.', 'Partners and chicks know each other by voice.', 'Breeds in winter, mostly on coastal sea ice.', 'Loss of sea ice is the main danger ahead.'],
    sources: [
      { title: 'Wikipedia: Emperor penguin', url: 'https://en.wikipedia.org/wiki/Emperor_penguin', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Aptenodytes forsteri', url: 'https://animaldiversity.org/accounts/Aptenodytes_forsteri/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
  hummingbird: {
    cards: [
      { topic: 'body', title: 'Green back, slim bill, short legs', text: 'Ruby-throated hummingbirds are metallic green above and pale below, with a long, straight, slim bill. Females are slightly larger than males and have a dull grayish throat and a square, white-tipped tail. Males have a brilliant red throat and a forked tail. Their legs are so short that along a branch they can only shuffle.' },
      { topic: 'food', title: 'Nectar plus insects and spiders', text: 'Nectar is a main food, but so are small insects and spiders, which supply protein, minerals and vitamins. The birds reach into flowers with a long, stretchable tongue. They catch insects in the air or pick them from leaves, bark and spider webs. When nectar is scarce, they also drink tree sap.' },
      { topic: 'behavior', title: 'Loners that fuel up to migrate', text: 'These hummingbirds live alone and defend their space, chasing off others of their kind. They are active by day. Each year they migrate, and some cross the Gulf of Mexico without stopping. Before that crossing they can double their body fat, then live on it for about 20 hours with no food or water.' },
      { topic: 'family', title: 'Mothers raise the chicks alone', text: 'Males court with looping dives, then leave soon after mating. The female builds the nest, often on a small tree branch, from bud scales, spider silk and soft fibers, with lichen outside. She usually lays two eggs and warms them for 10 to 14 days. The young leave after 18 to 22 days.' },
      { topic: 'home', title: 'Summers north, winters south', text: 'In summer these birds breed in the eastern United States and southern Canada. They use forests and their edges, orchards and gardens. Most spend the winter in Florida, southern Mexico, Central America and the West Indies. Winter homes include tropical forests, citrus groves, hedgerows, riverbanks, marshes and old fields.' },
      { topic: 'threats', title: 'Cats and swift hunting birds', text: 'House cats and swift birds, such as hawks and kites, are among this hummingbird’s main predators. They likely ambush it while it sits, because a flying adult is too nimble for most hunters. The species is listed as least concern, but a census reported in 2021 found a 17 percent decline after earlier growth.' },
      { topic: 'people', title: 'Pollinators once hunted by collectors', text: 'Ruby-throated hummingbirds help people and plants by pollinating many native and farmed plants, carrying pollen between flowers. In the 1800s they were hunted for collections because of their small size and bright feathers, yet the species never became threatened. Today a treaty between the United States and Canada protects them.' },
    ],
    recap: ['A tiny green bird with a long bill and short legs.', 'Eats nectar, insects, spiders and sometimes tree sap.', 'Stores fat before crossing the Gulf of Mexico.', 'Females build the nest and raise the young alone.', 'Cats and swift birds hunt it, and 2021 showed a decline.'],
    sources: [
      { title: 'Wikipedia: Ruby-throated hummingbird', url: 'https://en.wikipedia.org/wiki/Ruby-throated_hummingbird', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Archilochus colubris', url: 'https://animaldiversity.org/accounts/Archilochus_colubris/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
  'barn-owl': {
    cards: [
      { topic: 'body', title: 'A pale face and dangling legs', text: 'The American barn owl is a medium-sized, pale owl with long wings and a short, squarish tail. Its heart-shaped face with black eyes can look like a mask. In flight, its path rises and falls and its feathered legs dangle, which helps tell it apart from other owls. Among barn owls, females tend to be larger than males.' },
      { topic: 'food', title: 'Small mammals fill most meals', text: 'Barn owls mainly hunt small mammals, especially rodents. In North America, voles are the top choice, followed by shrews. They also take some birds, bats, lizards, amphibians and insects. Indigestible bits come back up as pellets, which researchers examine to learn what an owl has eaten.' },
      { topic: 'behavior', title: 'Screams, hisses and a swaying head', text: 'Barn owls are mostly night hunters that live alone or in pairs. By day they roost, or rest, in places such as tree holes, cliff cracks and barns. Their best-known call is a long, gargling scream. A disturbed owl may lower its head, sway it from side to side, hiss and snap its beak.' },
      { topic: 'family', title: 'Partners that often stay for life', text: 'Barn owls usually pair with one partner for as long as both live, though not always. The female sits on the eggs for about 30 days while the male brings her food. Because the warming begins with the first egg, chicks hatch over a long period, and the youngest may be weeks behind the oldest.' },
      { topic: 'home', title: 'Open country across the Americas', text: 'The American barn owl is native to North and South America and was introduced to Hawaii. It favors open country, such as farmland and grassland with some patches of woodland. It often hunts along woodland edges or in strips of rough grass beside pasture. For nests it uses holes and hollows in trees, cliffs and buildings.' },
      { topic: 'threats', title: 'Lost grassland and rat poison', text: 'Barn owls are not considered globally threatened, but some populations have declined. In North America, intensive farming has removed rough grassland, and habitat loss may be the most damaging factor. Rodent poisons, pesticides, vehicle collisions and power lines also cause harm, and longer snow cover may make northern winters harder. Great horned owls are among their natural predators.' },
      { topic: 'people', title: 'From omen to farm helper', text: 'In many rural places, people traditionally saw barn owls as signs of bad luck, with names such as ghost owl or death owl. Barn owls also help farmers by catching rodents, and some farmers find them more effective than poison. Nest boxes can greatly increase local numbers where good nesting sites are scarce.' },
    ],
    recap: ['A heart-shaped face and dangling legs help identify it.', 'Small mammals, especially rodents, make up most meals.', 'The male feeds the female while she warms the eggs.', 'Habitat loss and poisons have hurt some populations.'],
    sources: [
      { title: 'Wikipedia: American barn owl', url: 'https://en.wikipedia.org/wiki/American_barn_owl', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Tyto alba', url: 'https://animaldiversity.org/accounts/Tyto_alba/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
  'peregrine-falcon': {
    cards: [
      { topic: 'body', title: 'Long wings and a dark head', text: 'The peregrine is a large falcon, roughly the size of a crow in North America. It has long, tapered wings and a slim, short tail. The back is blue-gray, the pale underside is striped with bars, and the head is black. Females are larger than males. Size and color vary considerably among the 19 regional forms, called subspecies.' },
      { topic: 'food', title: 'A hunter of many birds', text: 'Birds make up nearly all of a peregrine’s prey. Pigeons and doves are especially important, but the menu ranges from tiny hummingbirds to sandhill cranes of about 3 kg. Worldwide, an estimated 1,500 to 2,000 bird species are caught somewhere by these falcons. They often watch from a high perch, such as a cliff or tall tree, before taking off.' },
      { topic: 'behavior', title: 'Striking from a steep dive', text: 'To hunt, a peregrine may soar high and then dive steeply onto its prey. It strikes one wing, which helps it avoid hurting itself on impact. These falcons are active by day and mostly live alone outside the breeding season. Some stay all year where winters are mild. Many Arctic breeders travel great distances, some from North America to Argentina and Chile.' },
      { topic: 'family', title: 'Courtship with food passed in flight', text: 'Courting peregrines perform aerial acrobatics, including spirals and steep dives. The male may pass prey to the female in midair while she flies upside down to take it. Pairs often stay together over many breeding seasons and are strongly attached to past nesting sites. The first year is hard, but falcons that survive it live about 13 years on average.' },
      { topic: 'home', title: 'At home from tundra to cities', text: 'Peregrines are among the most widespread birds of prey, found from Arctic tundra to the tropics. They favor open land, mountains, river valleys and coasts, and are rare in tropical habitats. Cliffs provide nest ledges. In cities, tall buildings can stand in for cliffs. Breeding pairs defend territories, and their nests are usually more than 1 km apart.' },
      { topic: 'threats', title: 'Pesticides once caused a collapse', text: 'Pesticides, especially DDT, made peregrines endangered over much of their range from the 1950s to the 1970s. These chemicals built up in the falcons’ body fat and thinned their eggshells, so fewer eggs hatched. The birds disappeared from some areas, including Belgium. Natural enemies of adults include great horned owls, golden eagles and gyrfalcons, a larger kind of falcon.' },
      { topic: 'people', title: 'Falconry partner and recovery success', text: 'People have flown peregrines in falconry, hunting with trained birds, for more than 3,000 years. When numbers crashed, recovery teams bred them and released young birds. Limits on DDT allowed those birds to breed successfully. The falcon left the US endangered list in 1999, and Canada declared it no longer at risk in 2017.' },
    ],
    recap: ['A widespread falcon with long wings and a dark head.', 'It mainly hunts birds, sometimes with a steep dive.', 'Courting pairs may pass food in midair.', 'Cliffs and tall buildings both offer nest sites.', 'Recovery followed captive breeding and limits on DDT.'],
    sources: [
      { title: 'Wikipedia: Peregrine falcon', url: 'https://en.wikipedia.org/wiki/Peregrine_falcon', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Falco peregrinus', url: 'https://animaldiversity.org/accounts/Falco_peregrinus/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
  osprey: {
    cards: [
      { topic: 'body', title: 'Made to hold wet, slippery fish', text: 'Ospreys are large birds of prey with a wingspan of roughly 1.3 to 1.8 m. Their long wings bend at the wrist joint. They are brown above and pale below, with a dark stripe through each eye. Dense, oily feathers keep them from becoming waterlogged, and backward-facing scales on the feet work like barbs to hold a catch.' },
      { topic: 'food', title: 'A menu of almost only fish', text: 'Fish make up about 99 percent of the diet. A typical catch weighs 150 to 300 g, though ospreys can take fish as heavy as 2 kg or more. They eat whatever kinds are within reach, in shallow water or near the surface of deeper water. Studies in North America have recorded more than 80 kinds of prey.' },
      { topic: 'behavior', title: 'Long journeys between seasons', text: 'Many ospreys migrate, while others stay in one place all year. European breeders spend winter in Africa, and many North American birds fly to South America. Studies of Swedish ospreys found that they cover about 260 to 280 km a day on migration. The journey is risky: more than half of Swedish ospreys’ yearly deaths happen during migration.' },
      { topic: 'family', title: 'Pairs that share the work', text: 'Ospreys usually have one mate, and a pair often reuses its nest for years, repairing it each season. The female usually lays two to four eggs. Both parents incubate them, keeping them warm for about 40 days. The male brings food to the female and chicks. When food is scarce, the chicks that hatched first are more likely to survive.' },
      { topic: 'home', title: 'At home near water worldwide', text: 'Ospreys are found on every continent except Antarctica, although they do not breed in South America. They can live almost anywhere that has safe nest sites and shallow water full of fish, including lakes, rivers, salt marshes and mangrove swamps. Nests are usually within a few kilometers of water. Scandinavia and the Chesapeake Bay have especially many.' },
      { topic: 'threats', title: 'Old dangers and newer ones', text: 'Egg collecting and shooting once did great harm, and later the insecticide DDT, which thinned eggshells, appeared to play a part in steep declines. Some places still face threats, mainly overfishing and poisoning by lead and mercury. In South Australia, coastal recreation and city growth put nest sites at risk, and power lines can be hazards. Among natural enemies, bald eagles and great horned owls take nestlings and sometimes adults.' },
      { topic: 'people', title: 'Watchers of river health', text: 'Ospreys may help people track the health of large rivers and bays. They eat fish, are sensitive to many pollutants and build nests that are easy to see. People also build nesting platforms for them. Some fishers once saw them as rivals, but studies show they take only a very small share of the fish harvested.' },
    ],
    recap: ['Oily feathers and barbed feet suit a life of catching fish.', 'Many migrate long distances, while others stay all year.', 'Both parents incubate, and the male brings food.', 'Some places still face overfishing and poisoning.'],
    sources: [
      { title: 'Wikipedia: Osprey', url: 'https://en.wikipedia.org/wiki/Osprey', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Pandion haliaetus', url: 'https://animaldiversity.org/accounts/Pandion_haliaetus/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
  'bar-headed-goose': {
    cards: [
      { topic: 'body', title: 'Muscles and wings suited to thin air', text: 'This pale gray goose has orange legs and weighs about 2 to 3 kg. Its wings are slightly large for its weight, which is believed to help at height. Its heart and flight muscles are rich in very fine blood vessels. These help bring oxygen to hard-working muscle where the air holds little of it.' },
      { topic: 'food', title: 'Grass in summer, grain in winter', text: 'Around the lakes and streams where they nest, these geese mostly graze on highland grasses. At other times of year they feed in farm fields on barley, rice, wheat and corn. That can damage crops for nearby villagers. The geese also help spread the seeds of the grasses they eat.' },
      { topic: 'behavior', title: 'Taking turns at the front', text: 'Migrating geese often fly in a V shape, which lowers each bird’s air resistance and saves energy. A tired leader drops back and another bird takes over. Calls and sight help them keep their spacing. The trip north is made in stages, and the climb over the Himalayas can take as little as seven hours without stopping.' },
      { topic: 'family', title: 'Ground nests in busy colonies', text: 'A male and female usually stay paired for several years, though extra females sometimes join them. Geese nest in large colonies, laying about three to eight eggs in a shallow ground nest. Lower-ranking females may slip eggs into another’s nest. Goslings hatch after 28 to 30 days and are ready to breed at three years.' },
      { topic: 'home', title: 'From Central Asia to South Asia', text: 'Breeding grounds stretch across Central Asia, including Mongolia, Russia, western China, the Tibetan Plateau and Kyrgyzstan. For winter, many fly south to India, Bangladesh and Nepal, while others stay on the southern Tibetan plateau. A few pairs descended from escaped captive birds also breed in Germany, far from the natural range.' },
      { topic: 'threats', title: 'Bird flu and natural predators', text: 'Bar-headed geese were among the early victims of a dangerous strain of bird flu, and they can carry and pass on the virus. Crows, foxes, ravens, sea eagles and gulls are among the animals that prey on them. Living in groups helps them spot danger. The species is Least Concern, and its total numbers may be rising.' },
      { topic: 'people', title: 'In old stories and modern wetlands', text: 'Some people suggest this goose inspired the Hamsa, a bird in Indian mythology, though that name generally refers to the swan in old Sanskrit writing. Today the geese draw visitors interested in wildlife to places where they stop on migration. They are also often kept in captivity, where they breed readily.' },
    ],
    recap: ['Slightly large wings and fine blood vessels help in thin air.', 'It grazes on grass and also feeds in grain fields.', 'V formations save energy on long flights.', 'It nests on the ground in colonies.', 'Bird flu and predators are known dangers.'],
    sources: [
      { title: 'Wikipedia: Bar-headed goose', url: 'https://en.wikipedia.org/wiki/Bar-headed_goose', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Anser indicus', url: 'https://animaldiversity.org/accounts/Anser_indicus/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
};
