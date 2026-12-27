import type { Photo } from '../../lib/types';

// One photo per animal, all from Wikimedia Commons and openly licensed. Each file is named after the animal's id.
const files = import.meta.glob<string>('./*.webp', { eager: true, import: 'default', query: '?url' });

const credits: Record<string, Omit<Photo, 'src'>> = {
  'kakapo': {
    credit: 'Kimberley Collins', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:K%C4%81k%C4%81p%C5%8D_at_Dunedin_Wildlife_Hospital.jpg',
    alt: 'A round, moss-green kākāpō facing the camera, with whisker-like feathers around its pale bill.',
  },
  'shoebill': {
    credit: 'Eric Inafuku', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Balaeniceps_rex_-East_Africa-8.jpg',
    alt: 'A tall blue-gray shoebill among green leaves, showing its huge, shoe-shaped bill.',
  },
  'emperor-penguin': {
    credit: 'Christopher Michel', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Penguin_in_Antarctica_jumping_out_of_the_water.jpg',
    alt: 'An emperor penguin leaping out of the water onto the ice, with a group of penguins behind it.',
  },
  'hummingbird': {
    credit: 'jeffreyw', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Archilochus_colubris_-flying_-male-8.jpg',
    alt: 'A male ruby-throated hummingbird hovering with wings spread, its throat glowing red.',
  },
  'barn-owl': {
    credit: 'Brian Ferguson, USFWS', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:American_Barn_Owl,_Bear_River,_Utah_(9637780911).jpg',
    page: 'https://commons.wikimedia.org/wiki/File:American_Barn_Owl,_Bear_River,_Utah_(9637780911).jpg',
    alt: 'A barn owl with a white heart-shaped face, dark eyes and golden speckled wings.',
  },
  'peregrine-falcon': {
    credit: 'Mykola Swarnyk', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Falco_peregrinus_m_Humber_Bay_Park_Toronto.jpg',
    alt: 'A peregrine falcon on a bare branch, with a dark head, yellow eye ring and barred chest.',
  },
  'osprey': {
    credit: 'Chuck Homler, Focus On Wildlife', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Osprey_Perched_Snag_Heislerville.jpg',
    alt: 'An osprey perched on a dead branch, brown above and white below, with a dark stripe through its eye.',
  },
  'common-raven': {
    credit: 'Frank Schulenburg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Corvus_corax_clarionensis,_Point_Reyes_National_Seashore.jpg',
    alt: 'A glossy black raven on grassy ground, calling with its bill wide open.',
  },
  'bar-headed-goose': {
    credit: 'Tisha Mukherjee', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Bar-headed_Goose_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_02.jpg',
    alt: 'A pale gray goose standing in mud, with two dark bars across the back of its white head.',
  },
  'greater-flamingo': {
    credit: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:010_Greater_flamingos_male_and_female_in_the_Camargue_during_mating_season_Photo_by_Giles_Laurent.jpg',
    alt: 'Two pale pink flamingos facing each other in shallow blue water, necks curved.',
  },
  'axolotl': {
    credit: 'LoKiLeCh', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Axolotl_ganz.jpg',
    alt: 'A dark, mottled axolotl on sand underwater, with feathery gills behind its wide head.',
  },
  'mantis-shrimp': {
    credit: 'Cédric Péneau', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Odontodactylus_scyllarus_R%C3%A9union.jpg',
    alt: 'A peacock mantis shrimp in green, red and blue, its eyes raised on stalks.',
  },
  'sunda-pangolin': {
    credit: 'Piekfrosch', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Pangolin_borneo.jpg',
    alt: 'A pangolin covered in brown overlapping scales, walking over fallen branches.',
  },
  'arctic-tern': {
    credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Arctic_tern_(Sterna_paradisaea)_Flatey_3.jpg',
    alt: 'An Arctic tern with a black cap, red bill and long tail, perched on a post.',
  },
  'tardigrade': {
    credit: 'E. Schokraie and others, PLOS ONE', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5',
    page: 'https://commons.wikimedia.org/wiki/File:SEM_image_of_Milnesium_tardigradum_in_active_state_-_journal.pone.0045682.g001-2_(white_background).png',
    alt: 'A microscope image of a tardigrade, a plump, wrinkled animal with short clawed legs.',
  },
  'okapi': {
    credit: 'Daniel Jolivet', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Saint-Aignan_(Loir-et-Cher)._Okapi.jpg',
    alt: 'An okapi with a dark brown body and white stripes across its legs.',
  },
  'superb-lyrebird': {
    credit: 'John Manger, CSIRO', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    page: 'https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_10356_Superb_Lyrebird.jpg',
    alt: 'A gray-brown superb lyrebird on the forest floor, its long, banded tail trailing behind.',
  },
  'whale-shark': {
    credit: 'Eckert, FGBNMS', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Rhincodon_typus_fgbnms.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Rhincodon_typus_fgbnms.jpg',
    alt: 'A whale shark swimming in blue water, its broad body covered in pale spots.',
  },
  'electric-eel': {
    credit: 'Stan Shebs', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Electrophorus_electricus_3.jpg',
    alt: 'A thick, brownish electric eel with a flat head and tiny eyes, resting by a log in an aquarium.',
    note: 'A live electric eel. Its exact species isn’t confirmed.',
  },
  'greenland-shark': {
    credit: 'NOAA Okeanos Explorer Program', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Somniosus_microcephalus_okeanos.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Somniosus_microcephalus_okeanos.jpg',
    alt: 'A mottled gray Greenland shark with small fins, swimming just above the dark seafloor.',
  },
  'coelacanth': {
    credit: 'Bruce A.S. Henderson', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Coelacanth_off_Pumula_on_the_KwaZulu-Natal_South_Coast,_South_Africa,_on_22_November_2019.png',
    alt: 'A blue coelacanth with white blotches and fleshy fins, swimming beside a rocky reef.',
  },
  'monarch': {
    credit: 'Kenneth Dwain Harrelson', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Monarch_In_May.jpg',
    alt: 'A monarch butterfly with open orange wings, black veins and white-spotted edges, on clover.',
  },
  'mimic-octopus': {
    credit: 'Steve Childs', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Mimic_Octopus_2.jpg',
    alt: 'A mimic octopus seen from above, its long brown-and-white striped arms spread over sand.',
  },
  'horseshoe-crab': {
    credit: 'Hans Hillewaert', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Limulus_polyphemus_(aq.).jpg',
    alt: 'A horseshoe crab from above, with a smooth, domed brown shell and a spiny rear edge.',
  },
  'firefly': {
    credit: 'art farmer', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Photinus_pyralis_Firefly_3.jpg',
    alt: 'A firefly with its wing cases open against black, showing the pale yellow light organ on its belly.',
  },
  'immortal-jellyfish': {
    credit: 'Dr. Karen J. Osborn', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    page: 'https://commons.wikimedia.org/wiki/File:Turritopsisdohrnii.jpeg',
    alt: 'A tiny, clear, round jellyfish with a pale yellow center, against black water.',
  },
  'globe-skimmer': {
    credit: 'Jeevan Jose', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Pantala_flavescens-Kadavoor-2017-05-04-002.jpg',
    alt: 'A golden dragonfly hanging from a green stem, with four long, clear wings.',
  },
  'platypus': {
    credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Duck-billed_platypus_(Ornithorhynchus_anatinus)_Scottsdale.jpg',
    alt: 'A brown platypus floating at the surface of greenish water, its flat bill in front.',
  },
  'red-panda': {
    credit: 'Mathias Appel', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    page: 'https://commons.wikimedia.org/wiki/File:Red_Panda_(24986761703).jpg',
    alt: 'A red panda with a white-marked face, black legs and a ringed tail, resting on a log.',
  },
  'snow-leopard': {
    credit: 'Irbis1983', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Irbis4.JPG',
    page: 'https://commons.wikimedia.org/wiki/File:Irbis4.JPG',
    alt: 'A snow leopard standing on a snowy slope, with thick gray fur and dark rosettes.',
  },
  'aye-aye': {
    credit: 'nomis-simon', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Wild_aye_aye.jpg',
    alt: 'An aye-aye in a tree at night, with shaggy dark fur, large ears and orange eyes.',
  },
  'naked-mole-rat': {
    credit: 'Kein keen', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Webs180130-rat.jpg',
    alt: 'A pink, nearly hairless naked mole-rat with wrinkled skin and long front teeth.',
  },
  'narwhal': {
    credit: 'Gazprom Neft press service', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B0%D1%80%D0%B2%D0%B0%D0%BB_%D0%B2_%D1%80%D0%BE%D1%81%D1%81%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B9_%D0%90%D1%80%D0%BA%D1%82%D0%B8%D0%BA%D0%B5.jpg',
    alt: 'A speckled gray-and-white narwhal seen from above in dark water.',
  },
  'sea-otter': {
    credit: 'Marshal Hedin', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Sea_Otter_(Enhydra_lutris)_(25169790524)_crop.jpg',
    alt: 'A sea otter floating upright in the water, with a pale furry face and its paws near its chest.',
  },
  'african-elephant': {
    credit: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg',
    alt: 'A male African savanna elephant with curved tusks, walking across dry grassland.',
  },
  'giant-anteater': {
    credit: 'Malene Thyssen', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Myresluger2.jpg',
    alt: 'A giant anteater with a long narrow snout, a black and white shoulder stripe and a bushy tail.',
  },
  'saiga': {
    credit: 'Andrey Giljov', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Saiga_antelope_at_the_Stepnoi_Sanctuary.jpg',
    alt: 'A tan saiga antelope with ridged horns and a large, drooping nose, walking on wet ground.',
  },
  'virginia-opossum': {
    credit: 'Cody Pope', license: 'CC BY-SA 2.5', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
    page: 'https://commons.wikimedia.org/wiki/File:Opossum_2.jpg',
    alt: 'A Virginia opossum with a white face and gray fur, gripping a branch in winter.',
  },
  'vaquita': {
    credit: 'Paula Olson, NOAA', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Vaquita4_Olson_NOAA.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Vaquita4_Olson_NOAA.jpg',
    alt: 'A vaquita at the surface, showing its dark back and tall, triangular fin.',
  },
  'sperm-whale': {
    credit: 'Gabriel Barathieu', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Mother_and_baby_sperm_whale.jpg',
    alt: 'A sperm whale and her calf swimming side by side in deep blue water.',
  },
  'komodo-dragon': {
    credit: 'James Jolokia (james1203)', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:202306_Varanus_komodoensis.jpg',
    alt: 'A Komodo dragon walking toward the camera on bare ground, its forked tongue out.',
  },
  'green-sea-turtle': {
    credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg',
    alt: 'A green sea turtle from above, swimming with its flippers spread over pale sand.',
  },
  'tuatara': {
    credit: 'Sid Mosdell', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Tuatara_(5205719005).jpg',
    alt: 'An olive-brown tuatara with a crest of spines along its neck, on a mossy bank.',
  },
  'eastern-box-turtle': {
    credit: 'Jarek Tuszyński', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Eastern_Box_Turtle_(Terrapene_carolina_carolina)_-_Fairfax_-_01.JPG',
    alt: 'An Eastern box turtle with a yellow-marked shell and a red eye, looking out through green plants.',
  },
  'gharial': {
    credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Gharial_(Gavialis_gangeticus)_male.jpg',
    alt: 'A gharial lying in the water, with a long, very thin snout tipped by a rounded knob.',
  },
  'gila-monster': {
    credit: 'Blueag9', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Gila_monster2.JPG',
    alt: 'A curled-up Gila monster with beaded black and pinkish-tan skin.',
  },
  'panther-chameleon': {
    credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Panther_chameleon_(Furcifer_pardalis)_male_Nosy_Be.jpg',
    alt: 'A bright green panther chameleon with pale and dark bands, walking along a thin branch.',
  },
  'golden-poison-frog': {
    credit: 'Wilfried Berns', license: 'CC BY-SA 2.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/de/deed.en',
    page: 'https://commons.wikimedia.org/wiki/File:Schrecklicherpfeilgiftfrosch-01.jpg',
    alt: 'A bright yellow golden poison frog with large black eyes, sitting on dark ground.',
  },
  'wood-frog': {
    credit: 'Brian Gratwicke', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Lithobates_sylvaticus_(Woodfrog).jpg',
    alt: 'A tan wood frog with a dark mask behind its eye, against a white background.',
  },
  'hellbender': {
    credit: 'Brian Gratwicke', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Hellbender.jpg',
    alt: 'A mottled orange-brown hellbender with a flat head and wrinkled sides, against a white background.',
  },
};

export const photos: Record<string, Photo> = Object.fromEntries(
  Object.entries(credits).map(([id, p]) => [id, { ...p, src: files[`./${id}.webp`] }]));
