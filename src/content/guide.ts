export type GuideBlock = { h: string } | { p: string } | { list: string[] };

export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  tone: string;
  image?: string;
  alt?: string;
  body: GuideBlock[];
};

export const guides: Guide[] = [
  {
    slug: "best-time-to-visit-east-africa",
    title: "The best time to visit East Africa",
    excerpt: "Dry seasons, green seasons and the migration calendar, explained month by month.",
    readMinutes: 5,
    tone: "bg-saddle",
    image: "/images/akagera-savannah.jpg",
    alt: "Golden savannah in Akagera National Park",
    body: [
      {
        p: "East Africa sits on the equator, so its seasons are defined by rain rather than temperature. There are two dry seasons and two wet seasons, and the best time to go depends on what you want to see.",
      },
      { h: "Dry seasons: June to September and December to February" },
      {
        p: "These months are the most popular for good reason. Paths are drier, forest treks are more comfortable and wildlife gathers around shrinking water sources, which makes game viewing easier. Gorilla permits and the best lodges sell out first, so book early.",
      },
      { h: "Wet seasons: March to May and October to November" },
      {
        p: "Rain does not mean a ruined trip. The landscape is green and dramatic, crowds are thinner, many lodges offer lower rates and photographers enjoy softer light. Gorilla trekking continues all year, though trails can be muddy. Showers often come in the afternoon, leaving mornings clear.",
      },
      { h: "By experience" },
      {
        list: [
          "Gorilla and chimpanzee trekking: year-round, most comfortable in the dry months.",
          "Big Five safari in Rwanda: June to September for open viewing.",
          "The great migration: Serengeti all year on a changing circuit; the Mara river crossings usually run from July to October.",
          "Birdwatching: the wetter months bring migrant species and breeding plumage.",
          "Beach time in Zanzibar: the dry seasons, avoiding the heaviest rains in April and May.",
        ],
      },
      { h: "How we help" },
      {
        p: "Tell us your dates and what matters most, and we will match them to the right country and season, or suggest a nearby window that gives you the same experience with fewer crowds.",
      },
    ],
  },
  {
    slug: "visas-and-entry",
    title: "Visas and entry requirements",
    excerpt:
      "What most travellers need to know before flying to Rwanda, Uganda, Kenya or Tanzania.",
    readMinutes: 4,
    tone: "bg-teal",
    body: [
      {
        p: "Entry rules change, so always confirm the latest requirements with the relevant embassy or an official government website before you travel. This guide gives a general overview. We confirm the specifics for your passport as part of planning.",
      },
      { h: "Passport" },
      {
        p: "Your passport should be valid for at least six months from your arrival date and have several blank pages. Check this early; it is the most common cause of delays.",
      },
      { h: "Visas" },
      {
        p: "Many nationalities can obtain a visa on arrival or an electronic visa online for Rwanda, Uganda, Kenya and Tanzania. Applying online before you fly usually saves time at the airport. An East Africa Tourist Visa covers Rwanda, Uganda and Kenya for travellers who plan to cross between them.",
      },
      { h: "Health documents" },
      {
        p: "A yellow fever certificate may be required if you arrive from, or have recently transited through, a country with a risk of transmission. Ask your doctor or travel clinic about recommended vaccinations and malaria prevention well before departure.",
      },
      { h: "Travel insurance" },
      {
        p: "We recommend comprehensive insurance that includes medical cover and emergency evacuation, plus trip cancellation. This matters especially for treks and remote areas.",
      },
    ],
  },
  {
    slug: "health-and-safety",
    title: "Health and safety on safari",
    excerpt: "Staying well, staying comfortable and travelling with confidence.",
    readMinutes: 4,
    tone: "bg-slate",
    body: [
      {
        p: "East Africa is a welcoming region, and Rwanda in particular is known for being clean, orderly and safe. A few sensible habits help you stay healthy and relaxed.",
      },
      { h: "Before you go" },
      {
        list: [
          "See your doctor or a travel clinic six to eight weeks before departure.",
          "Ask about malaria prevention, routine vaccinations and any advice for the regions you will visit.",
          "Bring enough prescription medication for the trip, with a copy of the prescription.",
        ],
      },
      { h: "On the ground" },
      {
        list: [
          "Drink bottled or filtered water, and use insect repellent at dusk and dawn.",
          "Wear sun protection; the equatorial sun is strong, especially at altitude.",
          "Follow your guide's instructions closely around wildlife.",
          "Take care at altitude if you are prone to altitude effects. Lodges near the volcanoes sit at well over 2,000 metres.",
        ],
      },
      { h: "Gorilla health rules" },
      {
        p: "Mountain gorillas are susceptible to human illnesses. If you are unwell with a cough, cold or stomach illness, tell your guide before a trek. You may be asked not to go, which protects the gorillas, and we will help you rebook where possible.",
      },
      { h: "Safety" },
      {
        p: "Keep valuables out of sight in cities, use your lodge's safe, and let your host arrange transport after dark. Your Velmora designer is reachable around the clock for support.",
      },
    ],
  },
  {
    slug: "what-to-pack",
    title: "What to pack for East Africa",
    excerpt: "A calm, practical packing list for treks, safaris and lodge evenings.",
    readMinutes: 4,
    tone: "bg-teal",
    image: "/images/nyungwe-canopy-walk.jpeg",
    alt: "A walkway above the forest canopy at Nyungwe",
    body: [
      {
        p: "Pack light, pack layers and pack for a mix of cool mornings, warm days and the occasional shower. Internal flights often have soft-bag weight limits, so we will advise on luggage.",
      },
      { h: "Clothing" },
      {
        list: [
          "Neutral colours for safari: khaki, olive, tan and grey. Avoid bright colours and, in tsetse areas, dark blue and black.",
          "Long-sleeved shirts and long trousers for forest treks to protect against nettles and insects.",
          "A warm fleece or jacket for early mornings and evenings, and a light waterproof.",
          "Comfortable swimwear for lodge pools or the lake.",
          "One smarter outfit for dinners in the city or at your lodge.",
        ],
      },
      { h: "Gear" },
      {
        list: [
          "Sturdy, broken-in hiking boots with good grip.",
          "Gardening gloves for gorilla trekking, to protect against stinging plants.",
          "A daypack, a hat, sunglasses and a refillable bottle.",
          "Binoculars, and a camera with a zoom lens for wildlife.",
          "A power adaptor: Rwanda uses types C and J; Uganda and Kenya use type G.",
        ],
      },
      { h: "Good to know" },
      {
        p: "Rwanda has banned single-use plastic bags, and bags may be checked on arrival. Pack in reusable or cloth bags. Drones require permits and are generally not permitted in parks.",
      },
    ],
  },
  {
    slug: "money-tipping-and-connectivity",
    title: "Money, tipping and staying connected",
    excerpt: "Currency, cards, gratuities and mobile coverage, in plain terms.",
    readMinutes: 3,
    tone: "bg-saddle",
    body: [
      { h: "Currency" },
      {
        p: "Rwanda uses the Rwandan franc; Uganda, Kenya and Tanzania each have their own shilling. Your Velmora journey is largely paid in advance, so you will carry little cash. US dollars in recent, undamaged notes are widely accepted for tips and park fees.",
      },
      { h: "Cards and cash" },
      {
        p: "Major cards work in cities and larger lodges, though rural areas rely on cash. Withdraw small amounts from ATMs in cities and avoid carrying large sums.",
      },
      { h: "Tipping" },
      {
        p: "Tipping is appreciated in the safari and trekking world. We provide a simple guide with your travel documents, covering guides, trackers, porters and lodge staff, so you can tip comfortably and fairly. Gratuities are always at your discretion.",
      },
      { h: "Connectivity" },
      {
        p: "Mobile coverage is good in Kigali and along main roads, and improving elsewhere. Most lodges offer Wi-Fi, though it can be slow in remote areas. Local SIM cards are inexpensive and we can arrange one for you on arrival.",
      },
    ],
  },
  {
    slug: "responsible-travel",
    title: "Travelling responsibly",
    excerpt: "How your journey supports wildlife, communities and the places you visit.",
    readMinutes: 4,
    tone: "bg-teal",
    image: "/images/colobus-monkeys.jpeg",
    alt: "Colobus monkeys in the trees of Nyungwe",
    body: [
      {
        p: "Luxury and responsibility belong together. The wild places you visit exist because people chose to protect them, and tourism is a large part of how that protection is funded.",
      },
      { h: "Where your money goes" },
      {
        p: "Park fees and permits fund anti-poaching, veterinary care and ranger salaries. In Rwanda, a share of tourism revenue is shared with communities living around the parks to support schools, clinics and water projects.",
      },
      { h: "How we choose partners" },
      {
        list: [
          "Lodges that employ and train local people and buy locally.",
          "Operators who follow park rules on wildlife distance and group size.",
          "Community experiences where hosts set the terms and are fairly paid.",
        ],
      },
      { h: "What you can do" },
      {
        list: [
          "Follow your guide, keep your distance and never feed wildlife.",
          "Carry out what you carry in, and avoid single-use plastic.",
          "Ask before photographing people, and tip fairly.",
          "Choose a longer stay in fewer places to reduce your footprint.",
        ],
      },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
