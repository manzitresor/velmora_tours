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
];

export const getJourney = (slug: string) => journeys.find((j) => j.slug === slug);
