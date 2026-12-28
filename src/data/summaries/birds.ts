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
};
