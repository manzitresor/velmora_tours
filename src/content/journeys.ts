export type Journey = {
  slug: string;
  title: string;
  destination: string;
  days: number;
  summary: string;
  description: string;
  includes: string[];
  itinerary: { day: string; title: string; text: string }[];
  tone: string;
  image: string;
  alt: string;
};

export const journeys: Journey[] = [
  {
    slug: "private-gorilla-escape",
    title: "Private Gorilla Escape",
    destination: "Rwanda",
    days: 3,
    summary: "Three days, one unforgettable morning with a gorilla family.",
    description:
      "A short, seamless journey for travellers who want the gorilla encounter without compromise: private transfers from Kigali, a boutique lodge on the edge of Volcanoes National Park and a dedicated guide.",
    includes: [
      "Gorilla trekking permit",
      "Private vehicle and guide",
      "Two nights in a luxury lodge",
      "All meals",
      "Airport transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Kigali to the volcanoes",
        text: "Met on arrival and driven through the hills to your lodge, with time to settle in and meet your guide.",
      },
      {
        day: "Day 2",
        title: "Gorilla trek",
        text: "An early start, a briefing at the park, then an hour in the presence of a gorilla family. Afternoon at leisure.",
      },
      {
        day: "Day 3",
        title: "Golden monkeys and home",
        text: "An optional golden monkey visit before your transfer back to Kigali.",
      },
    ],
    tone: "bg-teal",
    image: "/images/gorilla-mother-and-infant.jpeg",
    alt: "A mountain gorilla mother holding her infant",
  },
  {
    slug: "rwanda-grand-journey",
    title: "Rwanda Grand Journey",
    destination: "Rwanda",
    days: 8,
    summary: "Gorillas, chimpanzees, Big Five and Lake Kivu in one route.",
    description:
      "Rwanda's four great landscapes in eight days: the volcanoes, Nyungwe's rainforest, the shore of Lake Kivu and the savannah of Akagera, linked by private transfers and the best lodges in each.",
    includes: [
      "Gorilla and chimpanzee permits",
      "Private vehicle and guide",
      "Seven nights in luxury lodges",
      "All meals",
      "Park and activity fees",
    ],
    itinerary: [
      {
        day: "Days 1–2",
        title: "Kigali and Volcanoes",
        text: "A short city introduction, then north to the volcanoes for your gorilla trek.",
      },
      {
        day: "Days 3–4",
        title: "Lake Kivu",
        text: "Slow days on the lake, with a boat trip and time to rest.",
      },
      {
        day: "Days 5–6",
        title: "Nyungwe Forest",
        text: "Chimpanzee tracking and the canopy walkway in ancient rainforest.",
      },
      {
        day: "Days 7–8",
        title: "Akagera",
        text: "Game drives and a boat safari before your flight home.",
      },
    ],
    tone: "bg-slate",
    image: "/images/nyungwe-canopy-walk.jpeg",
    alt: "The canopy walkway above Nyungwe Forest",
  },
  {
    slug: "east-africa-signature",
    title: "East Africa Signature",
    destination: "Rwanda · Kenya",
    days: 12,
    summary: "Gorillas in Rwanda, then the Masai Mara by private camp.",
    description:
      "Our most requested combination: the quiet intensity of a gorilla trek followed by the big skies of the Mara, with internal flights and private guides handled throughout.",
    includes: [
      "Gorilla permit",
      "Internal flights",
      "Private guides throughout",
      "Eleven nights in luxury lodges and camps",
      "All meals",
    ],
    itinerary: [
      {
        day: "Days 1–5",
        title: "Rwanda",
        text: "Kigali, Volcanoes National Park and Lake Kivu at an easy, unhurried pace.",
      },
      {
        day: "Days 6–11",
        title: "Kenya",
        text: "Fly to Nairobi, then on to the Masai Mara for game drives and a bush dinner.",
      },
      {
        day: "Day 12",
        title: "Departure",
        text: "A final breakfast and your transfer to the airport.",
      },
    ],
    tone: "bg-saddle",
    image: "/images/akagera-elephant.jpeg",
    alt: "An African elephant walking toward the camera",
  },

  {
    slug: "rwanda-primates-and-savannah",
    title: "Rwanda: Primates and Savannah",
    destination: "Rwanda",
    days: 6,
    summary: "Gorillas in the mist, then lions and rhinos on the plains.",
    description:
      "A balanced first journey through Rwanda: the forest and the savannah, a gorilla trek and a Big Five safari, hosted from Kigali to Kigali.",
    includes: [
      "Gorilla trekking permit",
      "Private vehicle and guide throughout",
      "Five nights in luxury lodges and camps",
      "All meals and park fees",
      "Airport transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Kigali",
        text: "Arrive, meet your guide and visit the Genocide Memorial or a gallery, depending on your energy.",
      },
      {
        day: "Days 2–3",
        title: "Volcanoes National Park",
        text: "A gorilla trek, with golden monkeys or a village visit on the second morning.",
      },
      {
        day: "Days 4–5",
        title: "Akagera National Park",
        text: "Game drives, a boat safari on Lake Ihema and a bush sundowner.",
      },
      {
        day: "Day 6",
        title: "Departure",
        text: "A relaxed morning and your transfer to Kigali airport.",
      },
    ],
    tone: "bg-saddle",
    image: "/images/akagera-savannah.jpg",
    alt: "The open savannah of Akagera National Park",
  },
  {
    slug: "romance-in-rwanda",
    title: "Romance in Rwanda",
    destination: "Rwanda",
    days: 8,
    summary: "A honeymoon of forest, lake and candlelight.",
    description:
      "A slower, more private journey for couples: a gorilla trek, a forest lodge with a view, then several quiet days by Lake Kivu with spa time and private dining.",
    includes: [
      "Gorilla trekking permit for two",
      "Private vehicle and guide",
      "Seven nights in boutique lodges and a lakeside villa",
      "All meals, with two private dinners",
      "Welcome gift and flowers on arrival",
    ],
    itinerary: [
      {
        day: "Days 1–2",
        title: "Kigali and the hills",
        text: "An easy arrival, a first dinner and a drive north through the hills.",
      },
      {
        day: "Days 3–4",
        title: "Volcanoes National Park",
        text: "A morning with the gorillas, then a spa treatment and a candlelit dinner.",
      },
      {
        day: "Days 5–7",
        title: "Lake Kivu",
        text: "Kayaking, a sunset cruise and long, quiet lunches overlooking the water.",
      },
      {
        day: "Day 8",
        title: "Departure",
        text: "A leisurely breakfast before the transfer to Kigali.",
      },
    ],
    tone: "bg-teal",
    image: "/images/rwanda-forest-lodge.jpeg",
    alt: "A thatched forest lodge among the hills of Rwanda at dusk",
  },
  {
    slug: "uganda-and-rwanda-primates",
    title: "Uganda and Rwanda Primates",
    destination: "Uganda · Rwanda",
    days: 10,
    summary: "Chimpanzees, gorillas and golden monkeys across two countries.",
    description:
      "For travellers who want every primate encounter: chimpanzee tracking in Kibale, gorillas in Bwindi and Volcanoes, and golden monkeys in the bamboo.",
    includes: [
      "Chimpanzee and gorilla permits",
      "Private vehicle and guide",
      "Nine nights in luxury lodges",
      "All meals and park fees",
      "Border crossing assistance",
    ],
    itinerary: [
      {
        day: "Days 1–2",
        title: "Entebbe to Kibale",
        text: "Arrive in Uganda and travel to Kibale for a morning of chimpanzee tracking.",
      },
      {
        day: "Days 3–4",
        title: "Queen Elizabeth National Park",
        text: "A boat safari on the Kazinga Channel and a game drive for tree-climbing lions.",
      },
      {
        day: "Days 5–6",
        title: "Bwindi Impenetrable Forest",
        text: "Gorilla trekking in the ancient forest, then a Batwa cultural walk.",
      },
      {
        day: "Days 7–9",
        title: "Rwanda",
        text: "Cross into Rwanda for a second gorilla trek and golden monkeys in Volcanoes.",
      },
      {
        day: "Day 10",
        title: "Departure",
        text: "Transfer to Kigali for your flight home.",
      },
    ],
    tone: "bg-slate",
    image: "/images/uganda-chimpanzee.jpeg",
    alt: "A chimpanzee sitting among green leaves",
  },
  {
    slug: "kenya-family-safari",
    title: "Kenya Family Safari",
    destination: "Kenya",
    days: 8,
    summary: "A family-friendly journey across the Mara and the lakes.",
    description:
      "Designed with younger travellers in mind: shorter drives, activities for all ages, family-friendly camps and a guide who loves answering questions.",
    includes: [
      "Private vehicle and family guide",
      "Seven nights in family-friendly lodges and camps",
      "All meals and park fees",
      "Junior ranger and nature activities",
      "Internal flights",
    ],
    itinerary: [
      {
        day: "Days 1–2",
        title: "Nairobi",
        text: "A gentle start with a giraffe centre visit and an elephant orphanage stop.",
      },
      {
        day: "Days 3–6",
        title: "Masai Mara",
        text: "Morning and afternoon drives, a village visit and a bush picnic.",
      },
      {
        day: "Days 7–8",
        title: "Lake and departure",
        text: "A last night by a lake, with a boat trip, before flying home.",
      },
    ],
    tone: "bg-teal",
    image: "/images/kenya-giraffes-mara.jpeg",
    alt: "Giraffes on the plains of the Masai Mara",
  },
  {
    slug: "serengeti-and-zanzibar",
    title: "Serengeti and Zanzibar",
    destination: "Tanzania",
    days: 10,
    summary: "The migration, then a barefoot finish on the Indian Ocean.",
    description:
      "A classic Tanzanian pairing: a week on the plains with the herds and big cats, followed by three nights of rest on a private Zanzibar beach.",
    includes: [
      "Private guide and safari vehicle",
      "Internal flights",
      "Nine nights in camps and a beach villa",
      "All meals on safari, breakfast on Zanzibar",
      "Stone Town walking tour",
    ],
    itinerary: [
      {
        day: "Days 1–2",
        title: "Arusha and Tarangire",
        text: "Arrive in Tanzania and begin with the elephants of Tarangire.",
      },
      {
        day: "Days 3–6",
        title: "Serengeti",
        text: "Follow the herds with a mobile or permanent camp and a sunrise balloon option.",
      },
      {
        day: "Days 7–10",
        title: "Zanzibar",
        text: "Fly to the island for Stone Town, a spice farm and long beach days.",
      },
    ],
    tone: "bg-saddle",
    image: "/images/lion-savannah.jpeg",
    alt: "A lion resting on the savannah",
  },
];

export const getJourney = (slug: string) => journeys.find((j) => j.slug === slug);
