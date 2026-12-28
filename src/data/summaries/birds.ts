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
};
