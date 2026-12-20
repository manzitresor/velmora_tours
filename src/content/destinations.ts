export type Destination = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  highlights: { title: string; text: string }[];
  bestTime: string;
  tone: string;
  image: string;
  alt: string;
};

export const destinations: Destination[] = [
  {
    slug: "rwanda",
    name: "Rwanda",
    tagline: "Gorillas, lakes and hill-top lodges",
    intro:
      "The land of a thousand hills pairs the world's most intimate wildlife encounters with quiet, beautifully run lodges. Spend a morning with a mountain gorilla family, an afternoon on the shore of Lake Kivu and an evening on safari in Akagera.",
    highlights: [
      {
        title: "Volcanoes National Park",
        text: "Trek through bamboo and mist to sit with a habituated gorilla family, with a private guide and a limited permit.",
      },
      {
        title: "Nyungwe Forest",
        text: "Ancient rainforest, a canopy walkway above the treetops and chimpanzee tracking at first light.",
      },
      {
        title: "Akagera National Park",
        text: "Savannah, lakes and the Big Five, from a private camp with game drives built around you.",
      },
      {
        title: "Lake Kivu",
        text: "Slow days on the water: kayaking, boat trips and a lakeside villa to finish the journey.",
      },
    ],
    bestTime: "June to September and December to February",
    tone: "bg-teal",
    image: "/images/rwanda-forest-lodge.jpeg",
    alt: "Thatched forest lodge among the hills of Rwanda at dusk",
  },
  {
    slug: "uganda",
    name: "Uganda",
    tagline: "Chimpanzees and the source of the Nile",
    intro:
      "The Pearl of Africa is wildly green and endlessly varied. Track gorillas in Bwindi, meet chimpanzees in Kibale and cruise past hippos on the Kazinga Channel in a single, unhurried journey.",
    highlights: [
      {
        title: "Bwindi Impenetrable Forest",
        text: "Home to half the world's mountain gorillas, with lodges tucked into the ridgelines.",
      },
      {
        title: "Kibale National Park",
        text: "The best place on earth to track chimpanzees, in forest alive with primates and birds.",
      },
      {
        title: "Queen Elizabeth National Park",
        text: "Tree-climbing lions, classic savannah and a boat safari on the Kazinga Channel.",
      },
      {
        title: "Murchison Falls",
        text: "Where the Nile forces itself through a rock gap, with game drives and river safaris.",
      },
    ],
    bestTime: "June to September and December to February",
    tone: "bg-slate",
    image: "/images/uganda-chimpanzee.jpeg",
    alt: "A chimpanzee resting in a fig tree",
  },
  {
    slug: "tanzania",
    name: "Tanzania",
    tagline: "Serengeti plains and Zanzibar shores",
    intro:
      "Vast skies, the great migration and white-sand islands. We build Tanzania journeys around the right season, the right camp and a guide who knows the plains by heart, then end them barefoot in Zanzibar.",
    highlights: [
      {
        title: "Serengeti",
        text: "Follow the migration with a mobile camp, or settle into a permanent luxury lodge on the plains.",
      },
      {
        title: "Ngorongoro Crater",
        text: "A wildlife-packed caldera, best seen at dawn before the crowds arrive.",
      },
      {
        title: "Tarangire",
        text: "Baobab-studded landscapes and some of the largest elephant herds in Africa.",
      },
      {
        title: "Zanzibar",
        text: "Stone Town's alleys, spice farms and private beach villas on the Indian Ocean.",
      },
    ],
    bestTime: "June to October for the migration; January to March for calving",
    tone: "bg-saddle",
    image: "/images/lion-savannah.jpeg",
    alt: "A lion resting on the savannah",
  },
  {
    slug: "kenya",
    name: "Kenya",
    tagline: "The Mara migration, by private camp",
    intro:
      "Kenya is safari at its most iconic. Cross the Masai Mara with a private guide, wake to elephants against Kilimanjaro in Amboseli and stay with giraffes at breakfast in Nairobi.",
    highlights: [
      {
        title: "Masai Mara",
        text: "Big cats, river crossings and exclusive conservancies where vehicles are limited.",
      },
      {
        title: "Amboseli",
        text: "Elephant herds beneath the snows of Kilimanjaro, at their best in the golden hour.",
      },
      {
        title: "Lake Naivasha",
        text: "Birdlife, hippo and walking safaris on the shores of a Rift Valley lake.",
      },
      {
        title: "Laikipia",
        text: "Private conservancies for night drives, horse riding and bush dinners under the stars.",
      },
    ],
    bestTime: "July to October and January to February",
    tone: "bg-teal",
    image: "/images/kenya-giraffes-mara.jpeg",
    alt: "Giraffes on the plains of the Masai Mara",
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
