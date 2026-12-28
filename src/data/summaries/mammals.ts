import type { Summary } from './types';

export const mammals: Record<string, Summary> = {
  'red-panda': {
    cards: [
      { topic: 'body', title: 'A coat that blends into mossy trees', text: 'The red panda’s colors appear to work as camouflage among red moss and trees covered in pale lichen. Long, coarse outer hairs lie over a soft, woolly undercoat. Dense hair covers the soles of the feet and lets it walk on snow. Curved claws that partly retract help with climbing.' },
      { topic: 'food', title: 'Mostly bamboo, chewed with care', text: 'Red pandas mostly eat bamboo, but also fruit, blossoms, acorns, eggs, birds and small mammals. Bamboo leaves may be the most plentiful food all year, and in winter they are the only food the animals can reach. A red panda bends bamboo down, holds the food in a front paw, and eats sitting, standing or even lying on its back. Each bite is chewed thoroughly before it is swallowed.' },
      { topic: 'behavior', title: 'Loners of dusk and dawn', text: 'Red pandas are most active at dusk, at dawn and during the night. Adults mostly live alone and mark their territory with urine, droppings and scent from glands. They have at least seven kinds of call, including barks, squeals, hoots and twitters. In heat they may stretch along a branch with legs dangling, and in cold they curl up with a hind leg over the face. If threatened, they may climb a tree or strike with their claws.' },
      { topic: 'family', title: 'Summer cubs in a padded den', text: 'Pregnancy lasts about 134 days, and most cubs arrive in June. Days before giving birth, the mother carries sticks, grass and leaves to a chosen spot, such as a hollow tree or rock crevice. A litter has one to four young. As the breeding season begins, males and females rest and feed closer together.' },
      { topic: 'home', title: 'Cool Himalayan forests with bamboo below', text: 'Red pandas live from Nepal, India and Bhutan to northern Myanmar and southwestern China. They favor mild forests of leaf-shedding and cone-bearing trees, usually with hollow trees and a lower layer of bamboo.' },
      { topic: 'threats', title: 'Crowded out by livestock and traps', text: 'Farm animals compete with red pandas for food, and their trampling holds back bamboo growth. Red pandas are also often caught in traps set for musk deer. Cutting down whole stands of forest can leave some bamboo species less able to regrow.' },
      { topic: 'people', title: 'Protected by law and by communities', text: 'Red pandas are protected in every country where they live, and hunting them is illegal. In Nepal, an anti-poaching unit and community monitoring operate in Langtang National Park, and forest user groups guard habitat elsewhere. The red panda is also the national animal of Sikkim, a state in India. London Zoo received one in 1869, and a breed registry called the International Red Panda Studbook was set up in 1978.' },
    ],
    recap: ['Its coloring and hairy soles suit mossy, snowy forests.', 'Bamboo leaves are vital, especially in winter.', 'Adults mostly live alone and leave scent marks.', 'Livestock, traps and forest cutting all cause harm.'],
    sources: [
      { title: 'Wikipedia: Red panda', url: 'https://en.wikipedia.org/wiki/Red_panda', checked: '2026-12-28' },
      { title: 'Animal Diversity Web, University of Michigan: Ailurus fulgens', url: 'https://animaldiversity.org/accounts/Ailurus_fulgens/', checked: '2026-12-28' },
    ],
    review: 'checked',
  },
};
