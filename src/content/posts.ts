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
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
