export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO yyyy-mm-dd
  readMinutes: number;
  tone: string;
  image?: string;
  alt?: string;
  body: ({ h: string } | { p: string })[];
};

export const posts: Post[] = [
  {
    slug: "what-to-expect-on-a-gorilla-trek",
    title: "What to expect on a gorilla trek",
    excerpt:
      "From the early briefing to the final hour in the forest, a calm guide to the day itself.",
    category: "Rwanda",
    date: "2026-11-12",
    readMinutes: 5,
    tone: "bg-teal",
    image: "/images/gorillas-in-the-undergrowth.jpeg",
    alt: "Two mountain gorillas in dense green undergrowth",
    body: [
      {
        p: "A gorilla trek is as much about the walk as the encounter. Days start early with a briefing at the park headquarters, where guides assign each group to a habituated family based on fitness and preference.",
      },
      { h: "The walk" },
      {
        p: "Treks can last anywhere from under an hour to several hours across steep, sometimes muddy terrain. Porters are available and worth hiring: they carry your pack, steady your arm and support local families.",
      },
      { h: "The hour" },
      {
        p: "Once you reach the family, you have one hour. Guides keep a respectful distance, and the gorillas largely carry on with their day. Put the camera down for a few minutes; it is the part you will remember most.",
      },
      { h: "What to bring" },
      {
        p: "Waterproof layers, sturdy boots, gloves for gripping vegetation and long sleeves against nettles. We prepare a tailored packing list for every guest.",
      },
    ],
  },
  {
    slug: "when-to-visit-rwanda",
    title: "When to visit Rwanda",
    excerpt:
      "Dry seasons, green seasons and why the shoulder months are often the best kept secret.",
    category: "Planning",
    date: "2026-10-03",
    readMinutes: 4,
    tone: "bg-slate",
    image: "/images/akagera-savannah.jpg",
    alt: "Wildlife on the savannah of Akagera National Park",
    body: [
      {
        p: "Rwanda sits close to the equator, so temperatures stay mild all year. What changes is the rain, and with it the colour of the hills and the condition of the trails.",
      },
      { h: "The dry seasons" },
      {
        p: "June to September and December to February are the driest months, with firmer trails and clearer views of the volcanoes. They are also the busiest, so permits and the best lodges are booked well ahead.",
      },
      { h: "The green seasons" },
      {
        p: "March to May and October to November bring rain, lush landscapes and quieter parks. Gorilla treks still run every day, and many guests prefer the solitude.",
      },
    ],
  },
  {
    slug: "lake-kivu-slow-travel",
    title: "Lake Kivu and the art of slowing down",
    excerpt: "Why a few days by the water is the perfect counterpart to a week of safari.",
    category: "Rwanda",
    date: "2026-09-18",
    readMinutes: 4,
    tone: "bg-saddle",
    body: [
      {
        p: "After the intensity of the forest, Lake Kivu is a gentle reset. The lake's quiet bays and terraced hills suit unhurried days: a morning paddle, a long lunch, a boat at sunset.",
      },
      { h: "Where we stay" },
      {
        p: "We favour small lakeside properties with private terraces, where staff know your name by the second morning and the pace is entirely yours.",
      },
      {
        p: "Pair the lake with Volcanoes or Nyungwe, and you have a journey with a natural rhythm: effort, then rest.",
      },
    ],
  },
  {
    slug: "combining-rwanda-and-the-masai-mara",
    title: "Combining Rwanda and the Masai Mara",
    excerpt:
      "Gorillas and big cats on a single trip: how we plan the route, the flights and the pace.",
    category: "Planning",
    date: "2026-08-22",
    readMinutes: 6,
    tone: "bg-teal",
    image: "/images/kenya-giraffes-mara.jpeg",
    alt: "Giraffes on the plains of the Masai Mara",
    body: [
      {
        p: "Our most requested combination links two very different kinds of wildlife: the quiet intimacy of a gorilla family and the sweep of the Mara's plains.",
      },
      { h: "Getting between them" },
      {
        p: "Direct flights connect Kigali and Nairobi, and a short charter takes you into the Mara. We handle every transfer so the journey feels like one continuous movement.",
      },
      { h: "How long to allow" },
      {
        p: "Ten to twelve days lets both halves breathe. Fewer than that and the trip starts to feel like a checklist, which is the opposite of what we design.",
      },
    ],
  },

  {
    slug: "rwanda-or-uganda-for-gorillas",
    title: "Rwanda or Uganda for gorillas?",
    excerpt: "Two excellent countries, two different experiences. How to choose.",
    category: "Planning",
    date: "2026-11-28",
    readMinutes: 5,
    tone: "bg-slate",
    image: "/images/gorillas-in-the-undergrowth.jpeg",
    alt: "Mountain gorillas in the undergrowth of the forest",
    body: [
      {
        p: "Both countries offer superb gorilla trekking, and many guests find the choice harder than the trek itself. The answer depends on what else you want from the journey.",
      },
      { h: "Rwanda: compact and easy" },
      {
        p: "Volcanoes National Park is a short drive from Kigali, so you can fit a gorilla trek into a short trip. Rwanda is small and well organised, with polished lodges, smooth roads and the chance to add Akagera or Nyungwe in a single itinerary. Permits are priced at a premium, in return for a low-impact, high-conservation model.",
      },
      { h: "Uganda: variety and value" },
      {
        p: "Bwindi has more habituated families and a range of terrain, and permits are generally less expensive. Uganda also adds chimpanzees at Kibale, tree-climbing lions at Queen Elizabeth and a wider sense of adventure. Distances are longer, so allow more time.",
      },
      { h: "Our view" },
      {
        p: "Choose Rwanda if time is short and you want effortless logistics. Choose Uganda if you want a longer, more varied trip. Choose both if you have ten days or more, and see how each forest feels. Permit prices and rules change, so we confirm current details when we plan your journey.",
      },
    ],
  },
  {
    slug: "akagera-big-five-comeback",
    title: "Akagera and the Big Five comeback",
    excerpt: "How a once-depleted savannah became one of Africa's conservation stories.",
    category: "Conservation",
    date: "2026-10-30",
    readMinutes: 4,
    tone: "bg-saddle",
    image: "/images/akagera-elephant.jpeg",
    alt: "An elephant walking across the Akagera savannah",
    body: [
      {
        p: "Akagera National Park is a quiet marvel. After years of pressure on its wildlife, a long-term management partnership has helped bring the park back to life.",
      },
      { h: "A remarkable return" },
      {
        p: "Lions were reintroduced in 2015, after an absence of many years. Black rhinos followed in 2017, and further rhinos have been brought in since. With elephants, buffalo and leopards already present, the park once again holds the full Big Five.",
      },
      { h: "What it means for visitors" },
      {
        p: "Akagera is compact and uncrowded, so you can enjoy game drives, boat safaris and sundowners without a long queue of vehicles. It is a good second stop after gorilla trekking, giving a contrast of open savannah and deep forest.",
      },
      { h: "Visiting well" },
      {
        p: "Park fees and tourism revenue help fund ranger teams and community projects. Choosing a longer stay and a private guide helps you spot more and supports the work that made the recovery possible.",
      },
    ],
  },
  {
    slug: "kwita-izina-gorilla-naming",
    title: "Kwita Izina: naming the gorillas",
    excerpt: "Rwanda's annual ceremony celebrates conservation and community.",
    category: "Culture",
    date: "2026-10-14",
    readMinutes: 3,
    tone: "bg-teal",
    image: "/images/intore-dancers.jpeg",
    alt: "Intore dancers performing in traditional costume",
    body: [
      {
        p: "Every year, Rwanda holds Kwita Izina, a naming ceremony for newborn mountain gorillas. It is part conservation event, part national celebration.",
      },
      { h: "A tradition made national" },
      {
        p: "In Rwandan culture, naming a child is a moment of family and community pride. The ceremony applies the same custom to baby gorillas, recognising rangers, trackers and communities as guardians of the animals. Held each year since 2005, it draws dancers, conservationists and visitors.",
      },
      { h: "Why it matters" },
      {
        p: "Kwita Izina keeps conservation visible. It honours the people who protect the gorillas and invites visitors to share in that success. If your dates align, we can arrange a place at the ceremony and time with local guests.",
      },
    ],
  },
  {
    slug: "a-day-in-kigali",
    title: "A day in Kigali",
    excerpt: "Memory, art and coffee in a calm, green capital.",
    category: "Rwanda",
    date: "2026-09-25",
    readMinutes: 4,
    tone: "bg-slate",
    body: [
      {
        p: "Kigali rewards a day or two before or after a trek. It is orderly, friendly and easy to walk or ride around, with a growing scene of galleries and cafés.",
      },
      { h: "Morning: the Memorial" },
      {
        p: "Begin at the Kigali Genocide Memorial, which documents the 1994 genocide against the Tutsi with care and dignity. Allow at least two hours and quiet time afterwards. Many guests tell us it deepens everything else they see in Rwanda.",
      },
      { h: "Midday: markets and lunch" },
      {
        p: "Visit Kimironko Market for fabrics, fruit and street food, then lunch at a restaurant serving modern Rwandan cooking. A local guide can make the market friendly rather than overwhelming.",
      },
      { h: "Afternoon: art and coffee" },
      {
        p: "Browse contemporary art studios and craft shops, then end the day with a cup of Rwandan coffee. Many roasters welcome visitors for tastings, and the coffee is well worth carrying home.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-safari-lodge",
    title: "How to choose a safari lodge",
    excerpt:
      "Location, size, service and sustainability: what we look for before recommending a stay.",
    category: "Planning",
    date: "2026-09-08",
    readMinutes: 4,
    tone: "bg-teal",
    image: "/images/rwanda-forest-lodge.jpeg",
    alt: "A thatched forest lodge among the hills of Rwanda at dusk",
    body: [
      {
        p: "The right lodge changes a trip. It is where you rest after a long trek, and often where the best memories are made. Here is what we look at before recommending one.",
      },
      { h: "Location" },
      {
        p: "Distance to the trailhead or the best game viewing matters more than a few extra amenities. A short morning transfer means a better-rested start.",
      },
      { h: "Size and atmosphere" },
      {
        p: "Small lodges offer privacy and personal service; larger ones offer more facilities. We match the style to your preferences, from a private villa to a camp with a communal fire.",
      },
      { h: "Service and food" },
      {
        p: "Look for staff who anticipate needs, kitchens that cook with local produce and hosts who know the area well and can adapt plans on the day.",
      },
      { h: "Sustainability" },
      {
        p: "We prefer lodges that employ and train local people, manage water and energy carefully, and contribute to community and conservation projects.",
      },
    ],
  },
  {
    slug: "first-timers-guide-to-safari",
    title: "A first-timer's guide to safari",
    excerpt: "What a day looks like, what to bring and how to relax into it.",
    category: "Planning",
    date: "2026-08-20",
    readMinutes: 5,
    tone: "bg-saddle",
    image: "/images/elephant-dust-bath.jpeg",
    alt: "An elephant throwing red dust over its back",
    body: [
      {
        p: "If you have never been on safari, the routine may surprise you. It is slower than you imagine, and that is part of the pleasure.",
      },
      { h: "A typical day" },
      {
        p: "Mornings begin early, often with tea and coffee before sunrise and a game drive in the cool light. Return for a late breakfast, rest through the heat of the day, then head out again in the afternoon for sundowners and the evening's wildlife.",
      },
      { h: "What to expect from sightings" },
      {
        p: "Safari is not a zoo. Some days are quiet and others are extraordinary. Your guide's skill is in reading tracks, sounds and behaviour, so listen to their advice and be patient.",
      },
      { h: "Simple tips" },
      {
        p: "Bring binoculars, layers and a sense of curiosity. Keep your voice low, follow your guide's instructions and remember that the animals set the schedule.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
