import type { Animal } from '../lib/types';
import { birds } from './species/birds';
import { firstSeven } from './species/firstSeven';
import { fish } from './species/fish';
import { invertebrates } from './species/invertebrates';
import { mammals } from './species/mammals';
import { reptilesAmphibians } from './species/reptilesAmphibians';

const all: Animal[] = [...firstSeven, ...mammals, ...birds, ...reptilesAmphibians, ...fish, ...invertebrates];

// The order players meet the animals. Neighbors come from different groups so the days feel varied.
const order = [
  'axolotl', 'kakapo', 'mantis-shrimp', 'red-panda', 'greenland-shark',
  'tuatara', 'arctic-tern', 'mimic-octopus', 'sunda-pangolin', 'wood-frog',
  'narwhal', 'monarch', 'peregrine-falcon', 'komodo-dragon', 'coelacanth',
  'platypus', 'tardigrade', 'emperor-penguin', 'golden-poison-frog', 'snow-leopard',
  'electric-eel', 'superb-lyrebird', 'horseshoe-crab', 'okapi', 'green-sea-turtle',
  'shoebill', 'naked-mole-rat', 'immortal-jellyfish', 'hummingbird', 'panther-chameleon',
  'sea-otter', 'globe-skimmer', 'barn-owl', 'whale-shark', 'aye-aye',
  'hellbender', 'saiga', 'bar-headed-goose', 'firefly', 'gharial',
  'african-elephant', 'osprey', 'eastern-box-turtle', 'giant-anteater', 'common-raven',
  'vaquita', 'gila-monster', 'greater-flamingo', 'sperm-whale', 'virginia-opossum',
];

const byId = new Map(all.map((a) => [a.id, a]));

/** All animals in play order. New ones missing from `order` are added at the end. */
export const animals: Animal[] = [
  ...order.map((id) => byId.get(id)).filter((a): a is Animal => !!a),
  ...all.filter((a) => !order.includes(a.id)),
];
export const animalById = (id: string) => byId.get(id);
