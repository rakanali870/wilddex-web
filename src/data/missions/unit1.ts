import chickadee from './photos/chickadee-perched.jpg';
import deerSnow from './photos/deer-snow.jpg';
import deerTails from './photos/deer-tails.jpg';
import geeseLine from './photos/geese-line.jpg';
import goose from './photos/goose-flying.jpg';
import digging from './photos/squirrel-digging.jpg';
import leaves from './photos/squirrel-leaves.jpg';
import pecking from './photos/woodpecker-pecking.jpg';
import trunk from './photos/woodpecker-trunk.jpg';
import type { Mission } from './types';

const ccBy2 = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' };
const publicDomain = { license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/' };
const nps = { title: 'National Park Service: 7 ways to safely watch wildlife', url: 'https://www.nps.gov/subjects/watchingwildlife/7ways.htm', checked: '2026-12-28' };
const checked = '2026-12-28';
const giveRoom = 'Give it room to move, and watch with binoculars or a zoom lens.';
const dontFeed = 'Don’t feed or touch it, and follow any distance rules posted in the park.';

// Unit 1: common animals that are active in a Northern Virginia winter.
export const unit1: Mission[] = [
  {
    id: 'squirrel-buried-food', animal: 'Eastern Gray Squirrel', behavior: 'Finding buried food',
    asks: 'How does a squirrel find buried food?',
    photo: {
      ...ccBy2, src: leaves, credit: 'Judy Gallagher',
      alt: 'A gray squirrel standing among dry brown leaves on the ground, its bushy tail raised behind it.',
      page: 'https://commons.wikimedia.org/wiki/File:Eastern_Grey_Squirrel_-_Sciurus_carolinensis,_Veteran%27s_Memorial_Park,_Woodbridge,_Virginia_(39058599744).jpg',
    },
    lookForPhoto: {
      ...ccBy2, src: digging, credit: 'Son of Groucho',
      alt: 'A gray squirrel seen from above, head down and digging in dark soil, with its tail stretched out behind.',
      page: 'https://commons.wikimedia.org/wiki/File:Sciurus_carolinensis_-near_St_Pauls_Cathedral,_London,_England-8.jpg',
    },
    ideas: [
      { title: 'Thousands of hiding places', text: 'A gray squirrel doesn’t rely on one big pantry. It splits its food among many small hiding places, a strategy called scatter hoarding. A single squirrel can bury up to 3,000 nuts in a season.' },
      { title: 'Why winter is the time to watch', text: 'Gray squirrels don’t hibernate, so they have to eat all winter. Food gets scarce in the cold months, and that is when the nuts they buried in fall pay off.' },
      { title: 'A map in its head', text: 'Memory does much of the work. In one experiment, gray squirrels remembered up to 24 hiding places for up to two months.' },
      { title: 'Then the nose takes over', text: 'Close to the spot, a squirrel looks for disturbed soil and sniffs before it digs. Smell can even lead it to a nut under snow. Several studies suggest memory matters more, but both help.' },
      { title: 'Tricks and forgotten nuts', text: 'Some squirrels fake it: they dig as if to bury a nut but leave nothing behind, which helps protect the real stash. Acorns that are never collected can sprout and become new oak trees.' },
    ],
    lookFor: [
      'A squirrel on the ground that stops to sniff or study one spot',
      'Digging in soil, leaves or snow',
      'Small open holes. A squirrel doesn’t bother to fill one in after taking the nut.',
    ],
    where: 'Yards, parks and woods with mature trees, especially oaks.',
    when: 'In daylight. In winter, activity peaks two to four hours before sunset.',
    watch: [
      giveRoom,
      'If it comes toward you, move back.',
      dontFeed,
    ],
    tooClose: ['It reacts to you', 'You could take a selfie with it'],
    tips: [
      'Go out two to four hours before sunset, when they are busiest in winter.',
      'Pick a spot near a mature oak and stand still for five minutes.',
      'Search the lawn for small open holes. They are signs that a squirrel has been digging, even if it has gone.',
      'Watching from a window counts.',
    ],
    question: {
      prompt: 'In January, a gray squirrel crosses a lawn, stops, sniffs the ground and digs up an acorn. What most likely led it there?',
      correct: 'Memory of the spot, with help from smell',
      wrong: ['Smell alone, with no memory of the spot', 'Digging test holes until it hit an acorn', 'Following another squirrel’s fresh tracks'],
      explanation: 'In one experiment, gray squirrels remembered up to 24 hiding places for up to two months. Smell helps them find the exact spot.',
    },
    sources: [
      { title: 'Scientific American: Do squirrels remember where they buried their nuts?', url: 'https://www.scientificamerican.com/article/do-squirrels-remember-where-they-buried-their-nuts', checked: '2026-12-26' },
      { title: 'Animal Diversity Web, University of Michigan: Sciurus carolinensis', url: 'https://animaldiversity.org/accounts/Sciurus_carolinensis/', checked: '2026-12-26' },
      { title: 'Maryland Department of Natural Resources: Squirrels', url: 'https://dnr.maryland.gov/wildlife/Pages/plants_wildlife/Squirrels.aspx', checked: '2026-12-26' },
      { title: 'Northern Woodlands: Nuts for acorns', url: 'https://northernwoodlands.org/outside_story/article/nuts-for-acorns', checked: '2026-12-26' },
      { title: 'Discover Wildlife: How squirrels find their nuts', url: 'https://www.discoverwildlife.com/mammals/how-squirrels-find-their-nuts', checked: '2026-12-26' },
      { title: 'Natural Resources Council of Maine: Gray squirrel', url: 'https://www.nrcm.org/nrcm-creature-feature/gray-squirrel/', checked: '2026-12-26' },
      { title: 'Wikipedia: Eastern gray squirrel', url: 'https://en.wikipedia.org/wiki/Eastern_gray_squirrel', checked: '2026-12-26' },
      nps,
    ],
    review: 'checked',
  },
  {
    id: 'woodpecker-tapping', animal: 'Downy Woodpecker', behavior: 'Tapping and drumming',
    asks: 'Why does a woodpecker hammer on a tree?',
    photo: {
      license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', src: trunk, credit: 'Seney Natural History Association',
      alt: 'A black and white downy woodpecker with a red patch on its head, clinging to the side of a tree trunk.',
      page: 'https://commons.wikimedia.org/wiki/File:2012_Photo_Contest_-_Wildlife_Category_(7944913484).jpg',
    },
    lookForPhoto: {
      license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', src: pecking, credit: 'Paul Danese',
      alt: 'A downy woodpecker leaning in with its bill against the bark of a tree trunk.',
      page: 'https://commons.wikimedia.org/wiki/File:20240325_downy_woodpecker_earle_park_PD206019.jpg',
    },
    ideas: [
      { title: 'Two kinds of hammering', text: 'A woodpecker hits wood for more than one reason. Slow, uneven tapping usually means it is looking for food. A fast, even roll is called drumming, and it is a message.' },
      { title: 'Winter is digging season', text: 'In summer, a downy woodpecker mostly picks insects off the outside of trees. In winter it does more tapping and digging, and makes shallow holes in the wood to find food.' },
      { title: 'What drumming says', text: 'Drumming helps a woodpecker claim a territory and attract a mate. Males and females both do it. A downy woodpecker can strike up to 17 times a second.' },
      { title: 'Late winter gets louder', text: 'In fall and early winter, males and females feed in separate areas. They pair up in late winter, and that is when drumming becomes common.' },
    ],
    lookFor: [
      'A small black and white bird climbing a trunk, branch or weed stalk',
      'Slow, uneven tapping, which usually means it is looking for food',
      'A fast, even roll, which means it is drumming',
    ],
    where: 'Open woods, parks and yards with trees. It also visits feeders with suet.',
    when: 'In daylight, all year. Drumming is most common in late winter and spring.',
    watch: [giveRoom, dontFeed],
    tooClose: ['It reacts to you', 'You could take a selfie with it'],
    tips: [
      'Stop and listen first. Woodpeckers are often easier to hear than to see.',
      'Look for a flock of chickadees. A downy woodpecker may be with them.',
      'Check dead limbs, where woodpeckers often drum.',
      'Watching from a window counts.',
    ],
    question: {
      prompt: 'On a February morning, you hear a fast, even roll from a dead limb. It stops, then starts again. What is the woodpecker most likely doing?',
      correct: 'Sending a message to other woodpeckers',
      wrong: ['Digging an insect out of the wood', 'Testing the limb for a place to feed', 'Making a shallow hole to reach food'],
      explanation: 'A fast, even roll is drumming. It helps claim a territory and attract a mate. Tapping for food is slower and less even.',
    },
    sources: [
      { title: 'Audubon: Downy woodpecker', url: 'https://www.audubon.org/field-guide/bird/downy-woodpecker', checked },
      { title: 'University of Maryland Extension: Downy woodpecker', url: 'https://extension.umd.edu/resource/woodland-wildlife-spotlight-downy-woodpecker', checked },
      { title: 'Animal Diversity Web, University of Michigan: Picoides pubescens', url: 'https://animaldiversity.org/accounts/Picoides_pubescens/', checked },
      { title: 'Scenic Hudson: Hearing the hidden meanings of woodpeckers', url: 'https://www.scenichudson.org/viewfinder/hearing-the-hidden-meanings-of-woodpeckers/', checked },
      nps,
    ],
    review: 'checked',
  },
  {
    id: 'goose-v-formation', animal: 'Canada Goose', behavior: 'Flying in a V',
    asks: 'Why do geese fly in a V?',
    photo: {
      ...ccBy2, src: goose, credit: 'Caroline Legg',
      alt: 'A Canada goose in flight against a golden sky, with its long black neck stretched forward and wings raised.',
      page: 'https://commons.wikimedia.org/wiki/File:Canada_Goose_(33221532448).jpg',
    },
    lookForPhoto: {
      ...publicDomain, src: geeseLine, credit: 'U.S. Fish and Wildlife Service',
      alt: 'A long slanted line of Canada geese flying across a cloudy blue sky.',
      page: 'https://commons.wikimedia.org/wiki/File:Canada_Geese_(31608127245).jpg',
    },
    ideas: [
      { title: 'A lift from the bird ahead', text: 'As a goose flaps, air swirls off the tips of its wings. Behind the goose and to the side, that air rises. The next goose can fly in the rising air and flap less.' },
      { title: 'Taking turns in front', text: 'The front is the most tiring place to fly, because no bird ahead is giving a lift. When the leader gets tired, another goose takes its place.' },
      { title: 'Keeping the leader in view', text: 'The V may also help geese see the leader and follow its turns. One researcher who tested both ideas thought saving energy was the main reason.' },
      { title: 'Some geese never leave', text: 'Many geese in cities and suburbs now stay all year. In winter, geese live where they can fly between water and feeding areas, so a flock overhead may only be on a short trip.' },
    ],
    lookFor: [
      'A V or a long slanted line of large birds',
      'A goose moving up to replace the one in front',
      'Honking in the air. Geese call to each other as they fly.',
    ],
    where: 'The sky near ponds, lakes, rivers, parks and open fields.',
    when: 'In daylight. In winter, watch between water and the grassy places where geese feed.',
    watch: [giveRoom, 'If geese are on the ground, walk around the flock, not through it.', dontFeed],
    tooClose: ['It reacts to you', 'It honks or hisses at you', 'You could take a selfie with it'],
    tips: [
      'Listen for honking, then look up.',
      'Find a pond or field where geese are feeding, and watch from a distance.',
      'The V is rarely perfect. A slanted line counts.',
      'Watching from a window counts.',
    ],
    question: {
      prompt: 'The goose at the front of a V drops back, and another takes its place. What is the most likely reason?',
      correct: 'The front is the most tiring place to fly',
      wrong: ['The leader wants a clearer view of the flock', 'The flock is about to land', 'The air behind the flock is calmer'],
      explanation: 'The leader gets no lift from a bird ahead, so it works hardest. Geese take turns in front.',
    },
    sources: [
      { title: 'Audubon: Why do birds fly in a V formation?', url: 'https://www.audubon.org/magazine/why-birds-fly-v-formation-migration-science', checked },
      { title: 'JSTOR Daily: Why do geese fly in V formations?', url: 'https://daily.jstor.org/geese-fly-v-formations/', checked },
      { title: 'Audubon: Canada goose', url: 'https://www.audubon.org/field-guide/bird/canada-goose', checked },
      { title: 'Animal Diversity Web, University of Michigan: Branta canadensis', url: 'https://animaldiversity.org/accounts/Branta_canadensis/', checked },
      nps,
    ],
    review: 'checked',
  },
  {
    id: 'deer-white-tail', animal: 'White-tailed Deer', behavior: 'Raising a white tail',
    asks: 'Why does a deer raise its white tail?',
    photo: {
      ...publicDomain, src: deerSnow, credit: 'U.S. Fish and Wildlife Service',
      alt: 'A white-tailed deer standing in dry grass between tree trunks, with patches of snow on the ground.',
      page: 'https://commons.wikimedia.org/wiki/File:White-tailed_Deer_Karl_E_Mundt_NWR_(52389094040).jpg',
    },
    lookForPhoto: {
      ...publicDomain, src: deerTails, credit: 'U.S. Fish and Wildlife Service',
      alt: 'A deer and a fawn seen from behind, running down a grassy track with their white tails raised.',
      page: 'https://commons.wikimedia.org/wiki/File:White-tailed_Deer_with_Fawn_(42828498502).jpg',
    },
    ideas: [
      { title: 'A hidden flag', text: 'When a white-tailed deer is relaxed, its tail hangs down and looks mostly brown. When it is alarmed, the tail goes up and shows bright white underneath. This is called flagging.' },
      { title: 'A warning to other deer', text: 'The raised tail warns other deer of danger. The white also helps them find and follow each other through thick plants as they run.' },
      { title: 'A message to the hunter', text: 'Flagging may also show a predator that it has been seen. Without surprise on its side, the predator may give up the chase.' },
      { title: 'They notice you first', text: 'Deer see and hear well, but they depend mainly on smell to detect danger. A deer may know you are there before you see it.' },
    ],
    lookFor: [
      'A calm deer with its tail down, showing mostly brown',
      'A raised white tail on a deer that is moving away',
      'Other deer running the same way',
    ],
    where: 'Places where woods meet fields. Deer are common across Virginia.',
    when: 'Around dawn and dusk. Deer are most active in low light.',
    watch: [
      'Never scare a deer to see its tail go up. A calm deer counts.',
      'Many national parks ask for at least 25 yards from most wildlife. Use binoculars or a zoom lens.',
      dontFeed,
    ],
    tooClose: ['It reacts to you, such as by raising its tail', 'You could take a selfie with it'],
    tips: [
      'Go near dawn or dusk, while there is enough light to see your way.',
      'Look along the edge of the woods, not only in the open.',
      'Look for gray-brown shapes. Deer are grayer in winter than in summer.',
      'Watching from a window counts.',
    ],
    question: {
      prompt: 'At dusk, a deer raises its tail and runs. Two others run after it. What did the raised tail most likely do?',
      correct: 'Warned the others and helped them follow',
      wrong: ['Told the others to stay still and hide', 'Helped the deer turn while running', 'Claimed the area for itself'],
      explanation: 'The white under the tail is a warning. It also helps deer follow each other as they run.',
    },
    sources: [
      { title: 'National Deer Association: Why do deer raise their tails when they run?', url: 'https://deerassociation.com/why-do-deer-raise-their-tails-when-they-run/', checked },
      { title: 'Virginia Department of Wildlife Resources: White-tailed deer', url: 'https://dwr.virginia.gov/wildlife/information/white-tailed-deer/', checked },
      { title: 'Animal Diversity Web, University of Michigan: Odocoileus virginianus', url: 'https://animaldiversity.org/accounts/Odocoileus_virginianus/', checked },
      nps,
    ],
    review: 'checked',
  },
  {
    id: 'chickadee-alarm-call', animal: 'Carolina Chickadee', behavior: 'Calling “dee-dee-dee”',
    asks: 'What does a chickadee’s “dee-dee-dee” mean?',
    photo: {
      ...ccBy2, src: chickadee, credit: 'Wildreturn',
      alt: 'A small gray bird with a black cap, black throat and white cheeks, perched on a bare branch.',
      page: 'https://commons.wikimedia.org/wiki/File:Carolina_Chickadee_-_50860108303.jpg',
    },
    ideas: [
      { title: 'More than a name', text: 'The chickadee is named for its call, a fast and buzzy chick-a-dee-dee-dee. The call can also carry a warning.' },
      { title: 'Count the dees', text: 'In one study, Carolina chickadees added more “dee” notes when they saw small birds of prey. Larger ones got fewer.' },
      { title: 'Why small means danger', text: 'A great horned owl is too big to catch a quick chickadee easily. Small owls and hawks can turn faster and catch small birds, so they are the greater threat.' },
      { title: 'Calling for backup', text: 'When a hunter is sitting still, chickadees may call others to gather and bother it. This is called mobbing. In a playback study, alarm calls about small predators drew more birds in.' },
    ],
    lookFor: [
      'A small gray bird with a black cap, black throat and white cheeks',
      'A fast, buzzy chick-a-dee-dee-dee',
      'Extra “dee” notes, or several small birds calling around one spot',
    ],
    where: 'Woods, parks and yards with trees. It also visits feeders for sunflower seeds.',
    when: 'In daylight. Carolina chickadees stay all year.',
    watch: [giveRoom, dontFeed],
    tooClose: ['It reacts to you', 'You could take a selfie with it'],
    tips: [
      'Stand still near some trees and listen for five minutes.',
      'If you hear one, look for others. In winter, chickadees often travel with woodpeckers and nuthatches.',
      'Hearing the call counts, even if it isn’t an alarm.',
      'Watching from a window counts.',
    ],
    question: {
      prompt: 'A chickadee adds many extra “dee” notes to its call. What has it most likely seen?',
      correct: 'A small owl that hunts small birds',
      wrong: ['A great horned owl', 'A hawk too big to chase it', 'A feeder it wants to share'],
      explanation: 'Small birds of prey are the greatest threat to a chickadee, so they get the most “dee” notes.',
    },
    sources: [
      { title: 'International Journal of Comparative Psychology: Chickadee calls and predator threat', url: 'https://journalpub.escholarship.org/uclapsych_ijcp/article/5390/galley/3243/download', checked },
      { title: 'University of Washington: Chickadees’ alarm calls carry information about size, threat of predator', url: 'https://www.washington.edu/news/2005/06/23/chickadees-alarm-calls-carry-information-about-size-threat-of-predator/', checked },
      { title: 'Audubon: Carolina chickadee', url: 'https://www.audubon.org/field-guide/bird/carolina-chickadee', checked },
      { title: 'Audubon: Downy woodpecker', url: 'https://www.audubon.org/field-guide/bird/downy-woodpecker', checked },
      nps,
    ],
    review: 'checked',
  },
];
