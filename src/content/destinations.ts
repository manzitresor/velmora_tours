export type Destination = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  highlights: { title: string; text: string }[];
  bestTime: string;
  tone: string;
  image?: string;
  alt?: string;
  /** "country" is the default. Places sit inside a country. */
  kind?: "country" | "place";
  country?: string;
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

  {
    slug: "volcanoes-national-park",
    name: "Volcanoes National Park",
    kind: "place",
    country: "Rwanda",
    tagline: "Home of the mountain gorilla",
    intro:
      "Five volcanoes rise out of the mist in Rwanda's north-west, their slopes cloaked in bamboo, hagenia forest and giant lobelia. This is the heart of mountain gorilla country, and the starting point for Rwanda's most celebrated wildlife encounter.",
    highlights: [
      {
        title: "Gorilla trekking",
        text: "Spend an hour with a habituated family, led by trackers and guides who know each member by name.",
      },
      {
        title: "Golden monkeys",
        text: "A lively, endangered primate found in the bamboo zone, and a gentler second activity.",
      },
      {
        title: "Dian Fossey's trail",
        text: "A hike to the research site where the primatologist worked, with views across the Virunga range.",
      },
      {
        title: "Twin lakes and villages",
        text: "Lakes Burera and Ruhondo, community visits and Intore dance nearby.",
      },
    ],
    bestTime: "June to September and December to February",
    tone: "bg-teal",
    image: "/images/volcano-gorilla-trekking.jpeg",
    alt: "Close-up of a mountain gorilla in Volcanoes National Park",
  },
  {
    slug: "nyungwe-forest",
    name: "Nyungwe Forest",
    kind: "place",
    country: "Rwanda",
    tagline: "Ancient rainforest, chimpanzees and a walk in the canopy",
    intro:
      "One of the oldest rainforests in Africa, Nyungwe is a vast, misty wilderness with thirteen primate species, hundreds of bird species and a suspended walkway above the treetops.",
    highlights: [
      {
        title: "Chimpanzee tracking",
        text: "Follow habituated communities through the forest at first light.",
      },
      {
        title: "Canopy walkway",
        text: "A secure bridge high above the forest floor, with views over the unbroken canopy.",
      },
      {
        title: "Colobus monkeys",
        text: "Large troops of black-and-white colobus moving through the trees, easily seen on gentle walks.",
      },
      {
        title: "Tea country",
        text: "Emerald plantations on the forest edge, with tastings and walks among the bushes.",
      },
    ],
    bestTime: "June to September and December to February",
    tone: "bg-slate",
    image: "/images/nyungwe-canopy-walk.jpeg",
    alt: "A suspended canopy walkway in Nyungwe Forest",
  },
  {
    slug: "akagera-national-park",
    name: "Akagera National Park",
    kind: "place",
    country: "Rwanda",
    tagline: "Rwanda's savannah, with the Big Five restored",
    intro:
      "On Rwanda's eastern border, Akagera protects open plains, wooded hills and a chain of lakes. After a remarkable restoration, lions, rhinos, elephants, buffalo and leopards are all present again.",
    highlights: [
      {
        title: "Game drives",
        text: "Dawn and dusk drives across savannah, with a guide who knows where the prides rest.",
      },
      {
        title: "Lake Ihema boat safari",
        text: "Hippos, crocodiles and an exceptional variety of water birds from the water.",
      },
      {
        title: "Rhino tracking",
        text: "Black and white rhinos have returned, and sightings are a highlight of the park.",
      },
      {
        title: "Bush dining",
        text: "Sundowners and dinners under the stars, arranged at remote viewpoints.",
      },
    ],
    bestTime: "June to September",
    tone: "bg-saddle",
    image: "/images/akagera-savannah.jpg",
    alt: "The open savannah of Akagera National Park",
  },
  {
    slug: "lake-kivu",
    name: "Lake Kivu",
    kind: "place",
    country: "Rwanda",
    tagline: "Rwanda's quiet lakeside coast",
    intro:
      "A long, calm lake edged with terraced hills, Kivu is the perfect place to rest at the end of a journey. Towns along the shore offer lodges, villas, restaurants and water activities.",
    highlights: [
      {
        title: "Kayaking and boat trips",
        text: "Paddle between small islands or take a sunset cruise with a drink in hand.",
      },
      {
        title: "Congo Nile Trail",
        text: "A scenic route along the shore for walkers and cyclists, with village stops.",
      },
      {
        title: "Coffee and tea",
        text: "Visit farms on the hills above the lake and taste the harvest at source.",
      },
    ],
    bestTime: "Year-round",
    tone: "bg-teal",
  },
  {
    slug: "kigali",
    name: "Kigali",
    kind: "place",
    country: "Rwanda",
    tagline: "A calm, green and remarkably clean capital",
    intro:
      "Kigali sits across a series of hills, with tree-lined streets, galleries, restaurants and a thoughtful memorial history. Most journeys begin and end here, and a night or two is worthwhile.",
    highlights: [
      {
        title: "Kigali Genocide Memorial",
        text: "A dignified and essential introduction to the country's history and its recovery.",
      },
      {
        title: "Galleries and craft",
        text: "Contemporary art studios, basketry and design shops showing the modern city.",
      },
      {
        title: "Kimironko Market",
        text: "A lively market of fabrics, produce and street food, best seen with a local guide.",
      },
      {
        title: "Coffee and dining",
        text: "A growing scene of roasters and restaurants, with Rwandan coffee at the centre.",
      },
    ],
    bestTime: "Year-round",
    tone: "bg-slate",
  },
  {
    slug: "bwindi-impenetrable-forest",
    name: "Bwindi Impenetrable Forest",
    kind: "place",
    country: "Uganda",
    tagline: "Ancient forest and half the world's mountain gorillas",
    intro:
      "A deep, steep and ancient rainforest in south-west Uganda, Bwindi shelters around half of the world's remaining mountain gorillas, along with forest elephants and hundreds of bird species.",
    highlights: [
      {
        title: "Gorilla trekking",
        text: "Several habituated families in different sectors, each with its own character and terrain.",
      },
      {
        title: "Batwa cultural experience",
        text: "Walk with members of the Batwa community to learn about forest life and traditions.",
      },
      {
        title: "Birding",
        text: "Many Albertine Rift endemics, which makes Bwindi a favourite of keen birders.",
      },
    ],
    bestTime: "June to September and December to February",
    tone: "bg-teal",
    image: "/images/gorillas-in-the-undergrowth.jpeg",
    alt: "Mountain gorillas in the undergrowth of Bwindi",
  },
  {
    slug: "serengeti",
    name: "Serengeti",
    kind: "place",
    country: "Tanzania",
    tagline: "Endless plains and the great migration",
    intro:
      "Tanzania's most famous park is a sea of grass that carries one of the great wildlife spectacles on earth: more than a million wildebeest and hundreds of thousands of zebra on a year-round circuit.",
    highlights: [
      {
        title: "The migration",
        text: "Herds move through the ecosystem according to the rains. We time your stay to where they are.",
      },
      {
        title: "Big cats",
        text: "Lions, leopards and cheetahs hunt across the plains and among the kopjes.",
      },
      {
        title: "Hot-air balloon",
        text: "A sunrise flight over the plains, followed by a bush breakfast.",
      },
    ],
    bestTime: "June to October for river crossings; year-round for wildlife",
    tone: "bg-saddle",
    image: "/images/lion-savannah.jpeg",
    alt: "A lion resting on the Serengeti savannah",
  },
  {
    slug: "masai-mara",
    name: "Masai Mara",
    kind: "place",
    country: "Kenya",
    tagline: "Big cats, rolling plains and river crossings",
    intro:
      "Kenya's best-known reserve offers some of Africa's most reliable big-cat sightings, and from July to October the migration's dramatic river crossings.",
    highlights: [
      {
        title: "Game drives",
        text: "Lions, cheetahs, elephants and giraffes across open grassland.",
      },
      {
        title: "Maasai community visits",
        text: "Meet the people of the conservancies and learn how tourism supports the land.",
      },
      {
        title: "Private conservancies",
        text: "Quieter, exclusive areas with fewer vehicles and night drives.",
      },
    ],
    bestTime: "July to October for the migration; year-round for wildlife",
    tone: "bg-teal",
    image: "/images/kenya-giraffes-mara.jpeg",
    alt: "Giraffes on the Masai Mara plains",
  },

  {
    slug: "kibale-national-park",
    name: "Kibale National Park",
    kind: "place",
    country: "Uganda",
    tagline: "The chimpanzee capital of Africa",
    intro:
      "A lush tropical forest in western Uganda, Kibale shelters one of the highest densities of primates on the continent, including habituated chimpanzee communities that can be tracked on foot.",
    highlights: [
      {
        title: "Chimpanzee tracking",
        text: "Follow guides and trackers into the forest to find a habituated community, often within a few hours.",
      },
      {
        title: "Eleven other primates",
        text: "Red colobus, black-and-white colobus, L'Hoest's monkeys and more, easily seen on forest walks.",
      },
      {
        title: "Bigodi Wetland Sanctuary",
        text: "A community-run walk through papyrus and forest, excellent for birds and monkeys.",
      },
    ],
    bestTime: "June to September and December to February",
    tone: "bg-slate",
    image: "/images/uganda-chimpanzee.jpeg",
    alt: "A chimpanzee sitting among green leaves in the forest",
  },
  {
    slug: "queen-elizabeth-national-park",
    name: "Queen Elizabeth National Park",
    kind: "place",
    country: "Uganda",
    tagline: "Tree-climbing lions and the Kazinga Channel",
    intro:
      "Uganda's most varied savannah park combines open plains, crater lakes and a wide channel that draws hippos, buffalo and elephants to its banks. It sits conveniently between Kibale and Bwindi.",
    highlights: [
      {
        title: "Kazinga Channel boat safari",
        text: "Glide past hippos, crocodiles, elephants and a huge variety of water birds on a private launch.",
      },
      {
        title: "Ishasha tree-climbing lions",
        text: "In the park's southern sector, lions are known to rest in the branches of fig trees.",
      },
      {
        title: "Game drives",
        text: "Dawn and dusk drives across the Kasenyi plains, with Uganda kob and buffalo in abundance.",
      },
    ],
    bestTime: "June to September and December to February",
    tone: "bg-saddle",
  },
  {
    slug: "tarangire-national-park",
    name: "Tarangire National Park",
    kind: "place",
    country: "Tanzania",
    tagline: "Elephants and baobabs on the dry-season river",
    intro:
      "Tarangire is famous for its large elephant herds and its ancient baobab trees. In the dry season, wildlife gathers along the Tarangire River, making it one of northern Tanzania's finest places to watch animals.",
    highlights: [
      {
        title: "Elephant herds",
        text: "Some of the largest gatherings of elephants in Tanzania, especially from June to October.",
      },
      {
        title: "Baobab landscapes",
        text: "Giant, centuries-old trees dotting the plains, wonderful in the late-afternoon light.",
      },
      {
        title: "Walking and night drives",
        text: "Selected camps offer guided walks and night drives outside the park boundary.",
      },
    ],
    bestTime: "June to October",
    tone: "bg-saddle",
    image: "/images/Elephant-pic-2.jpeg",
    alt: "An elephant covered in red dust walking along a track",
  },
  {
    slug: "zanzibar",
    name: "Zanzibar",
    kind: "place",
    country: "Tanzania",
    tagline: "Spice islands, white sand and Stone Town",
    intro:
      "A tropical finish after the plains: warm water, coral reefs, historic alleys and a long Swahili culture. Zanzibar is the natural end to a Tanzanian safari.",
    highlights: [
      {
        title: "Stone Town",
        text: "A UNESCO World Heritage old town of carved doors, markets, mosques and rooftop dinners.",
      },
      {
        title: "Beaches and reefs",
        text: "Private villas on white sand, with snorkelling, diving and sunset dhow trips.",
      },
      {
        title: "Spice farms",
        text: "Walk among clove, vanilla and cinnamon and taste the island's cooking at source.",
      },
    ],
    bestTime: "June to October and December to February",
    tone: "bg-teal",
  },
  {
    slug: "nairobi",
    name: "Nairobi",
    kind: "place",
    country: "Kenya",
    tagline: "A safari gateway with wildlife on its doorstep",
    intro:
      "Kenya's capital is the starting point for most journeys, and it has more to offer than a transit stop. A national park sits at the edge of the city, and there are giraffes, orphaned elephants and excellent restaurants within easy reach.",
    highlights: [
      {
        title: "Nairobi National Park",
        text: "A wildlife reserve with the city skyline behind it, ideal for a first game drive.",
      },
      {
        title: "Giraffe Centre and elephant orphanage",
        text: "Close encounters with giraffes and rescued baby elephants, especially popular with families.",
      },
      {
        title: "Karen and Nairobi dining",
        text: "Leafy suburbs, craft shops and some of East Africa's best restaurants.",
      },
    ],
    bestTime: "Year-round; January to February and June to October are driest",
    tone: "bg-slate",
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
