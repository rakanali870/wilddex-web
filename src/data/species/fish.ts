import { make } from './make';

export const fish = [
  make({
    id: 'whale-shark', name: 'Whale Shark', latin: 'Rhincodon typus', iucn: 'EN', group: 'Fish',
    habitat: 'Warm open ocean', range: 'Tropical seas worldwide', size: 'Up to 18 m', colors: ['#1F5273', '#2F6E96'],
    lessons: [
      ['A shark the size of a bus', 'The whale shark is the largest fish in the world. It is a shark, not a whale, but it is a gentle one: it feeds mostly on plankton, fish eggs and small fish.'],
      ['A map of spots', 'Every whale shark has its own pattern of pale spots. Researchers compare photos using software first developed to match patterns of stars. Pictures from divers have helped identify thousands of sharks.', 'What is odd about a whale shark’s eyes?', 'They are covered in tiny tooth-like scales, a kind of armor for the eyeball.'],
      ['Slow giants', 'Whale sharks swim slowly near the surface, so ships are a major danger, along with fishing nets. The species is endangered. Tourism can support protection when boats keep their distance and swimmers don’t touch.'],
    ],
    quiz: [
      ['What do whale sharks eat?', 'Plankton and small fish', 'Seals and dolphins', 'Other sharks', 'Seagrass', 'The biggest fish filters small food.'],
      ['How do scientists tell them apart?', 'By their spot patterns', 'By their voices', 'By their teeth', 'By their tail length', 'Each pattern is unique, like a fingerprint.'],
      ['What type of animal is a whale shark?', 'A fish', 'A whale', 'A dolphin', 'A giant ray', 'It is a shark, and sharks are fish.'],
    ],
  }),
  make({
    id: 'electric-eel', name: 'Volta’s Electric Eel', latin: 'Electrophorus voltai', iucn: 'LC', group: 'Fish',
    habitat: 'Rivers', range: 'Brazil & nearby highlands', size: 'Up to ~1.7 m', colors: ['#3A3F63', '#525986'],
    sources: ['https://www.smithsonianmag.com/smithsonian-institution/smithsonian-researchers-triple-number-electric-eel-fish-species-including-one-record-setting-shock-ability-180973079/', 'https://en.wikipedia.org/wiki/Electrophorus_voltai', 'https://phys.org/news/2019-09-species-electric-eel-highest-voltage.html'],
    lessons: [
      ['Not actually an eel', 'Electric eels are knifefish, closer to catfish and carp than to true eels. For over 200 years people thought there was one species. In 2019 scientists showed that there are three, including this one.'],
      ['A living battery', 'Thousands of special cells stacked in the body each make a tiny voltage. Fired together, they add up, much like batteries in a row. This species gives the strongest shock measured from any animal.', 'Guess: how strong is the record shock?', 'The previous record was 650 volts. The current is low and the pulse is very short.', '860 volts'],
      ['More than a weapon', 'Weak electric pulses help the fish sense its surroundings in murky water. Strong ones stun prey and scare off threats. The species is named for Alessandro Volta, who invented the battery. It is listed as Least Concern.'],
    ],
    quiz: [
      ['Which fish are close relatives of electric eels?', 'Catfish and carp', 'True eels', 'Sharks', 'Seahorses', 'Electric eels are knifefish.'],
      ['How do its cells reach such a high voltage?', 'They add up in a stack', 'They spin very fast', 'They heat the water', 'They store lightning', 'It works like batteries connected in series.'],
      ['What are its weak pulses for?', 'Sensing its surroundings', 'Cooking its food', 'Lighting the river', 'Cleaning its skin', 'They help it find its way in dark water.'],
    ],
  }),
  make({
    id: 'greenland-shark', name: 'Greenland Shark', latin: 'Somniosus microcephalus', iucn: 'VU', group: 'Fish',
    habitat: 'Cold, deep water', range: 'North Atlantic & Arctic', size: 'Up to 6–7 m', colors: ['#3B4450', '#545F6E'],
    sources: ['https://oceanservice.noaa.gov/facts/greenland-shark.html', 'https://www.nationalgeographic.com/animals/fish/facts/greenland-shark', 'https://www.livescience.com/greenland-shark'],
    lessons: [
      ['The slow giant of the north', 'Greenland sharks cruise cold, deep water at a walking pace, usually under 3 km/h. They grow very slowly and eat fish, seals and dead animals that sink from above.'],
      ['The oldest vertebrate', 'Scientists estimated the age of these sharks by dating tissue in the center of the eye lens, which forms before birth. The largest shark they studied was somewhere between 272 and 512 years old.', 'Guess: how long do they live, at the very least?', 'No other animal with a backbone is known to live as long.', '250+ years'],
      ['A long wait to grow up', 'Females may not be ready to have pups until about 150 years old. If too many are caught by accident, the population can’t bounce back quickly. The species is Vulnerable.'],
    ],
    quiz: [
      ['How did scientists estimate their age?', 'Dating tissue in the eye', 'Counting their teeth', 'Counting scars', 'Measuring their fins', 'The center of the lens forms before birth.'],
      ['When may females first have pups?', 'Around age 150', 'Around age 5', 'Around age 20', 'Around age 60', 'Slow growth makes the species easy to harm.'],
      ['What record does it hold?', 'Longest-lived vertebrate', 'Fastest shark', 'Largest fish', 'Deepest diver', 'It lives longer than any other animal with a backbone.'],
    ],
  }),
  make({
    id: 'coelacanth', name: 'African Coelacanth', latin: 'Latimeria chalumnae', iucn: 'CR', group: 'Fish',
    habitat: 'Deep rocky slopes', range: 'Western Indian Ocean', size: 'Up to 2 m', colors: ['#2C4470', '#406093'],
    sources: ['https://www.fisheries.noaa.gov/species/african-coelacanth', 'https://www.nationalgeographic.com/animals/article/primitive-coelacanth-fish-lives-to-a-hundred', 'https://www.cbc.ca/news/science/coelacanth-fossil-1.6074328'],
    lessons: [
      ['Back from the dead', 'Scientists knew coelacanths (say “SEE-la-kanths”) only from fossils and thought they died out with the dinosaurs. Then in 1938 one turned up in a catch off South Africa, very much not extinct.'],
      ['Fins like limbs', 'Coelacanths have fleshy, lobed fins with bones inside, and they move them in an alternating pattern, a bit like a trotting horse. They are related to the ancient fish whose descendants walked onto land.', 'Guess: how long does a coelacanth pregnancy last?', 'It is the longest estimated for any animal with a backbone.', '~5 years'],
      ['Life in slow motion', 'In 2021, researchers counted tiny rings on the scales and found that coelacanths can live about 100 years. Females mature in their fifties or later. The species is Critically Endangered, and accidental catches are a real threat.'],
    ],
    quiz: [
      ['Why was the 1938 discovery a shock?', 'They were thought extinct', 'It was found on land', 'It was a new color', 'It could talk', 'Science knew them only as fossils.'],
      ['How long can coelacanths live?', 'About 100 years', 'About 10 years', 'About 20 years', 'About 500 years', 'Older studies had guessed only 20.'],
      ['What is special about their fins?', 'They are fleshy, with bones', 'They are see-through', 'They fall off yearly', 'They are poisonous', 'Lobed fins link them to the ancestors of land animals.'],
    ],
  }),
];
