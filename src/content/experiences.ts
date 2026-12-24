export type Experience = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  story: string[];
  facts: { label: string; value: string }[];
  expect: { title: string; text: string }[];
  tips: string[];
  /** Destination slugs where this experience happens. */
  where: string[];
  tone: string;
  image?: string;
  alt?: string;
};

export const experiences: Experience[] = [
  {
    slug: "gorilla-trekking",
    name: "Gorilla trekking",
    tagline: "An hour in the company of a mountain gorilla family",
    intro:
      "Few wildlife encounters rival the moment a silverback looks up from the bamboo and simply carries on with his morning. It is quiet, close and deeply moving.",
    story: [
      "Mountain gorillas live only in the forested volcanoes and hills where Rwanda, Uganda and the Democratic Republic of the Congo meet. Thanks to decades of protection and community-led conservation, their numbers have slowly recovered, and a small number of habituated families can be visited each day.",
      "A trek begins at park headquarters with a briefing and the assignment of your family. Trackers who have been following the group since dawn radio the gorillas' position, and your guide leads a small party up through farmland, bamboo and montane forest. Once you reach the family, you stay with them for a single, unhurried hour.",
      "We handle the part that takes planning: securing permits well ahead, matching the trek to your fitness, arranging porters, and placing you in a lodge close to the trailhead so your morning starts rested rather than rushed.",
    ],
    facts: [
      { label: "Duration", value: "Half a day, including the hour with the gorillas" },
      { label: "Effort", value: "Easy to demanding, depending on where your family is" },
      { label: "Group size", value: "Small groups, typically up to eight visitors per family" },
      { label: "Minimum age", value: "15 years" },
      { label: "Best time", value: "Dry months, June to September and December to February" },
    ],
    expect: [
      {
        title: "Briefing and assignment",
        text: "You meet your guide, learn the rules of the encounter and are matched with a family that suits your pace.",
      },
      {
        title: "The trek",
        text: "Anything from a gentle thirty-minute walk to a few hours of steeper ground. Porters are available and we recommend them.",
      },
      {
        title: "The hour",
        text: "You keep a respectful distance and watch the family feed, play and rest. Photographs are welcome; flash is not.",
      },
    ],
    tips: [
      "Book permits as early as you can. Dates in the dry months sell out first.",
      "Wear long sleeves, sturdy boots and light waterproofs, and bring gloves for the stinging nettles.",
      "Anyone with a cold or illness should tell us beforehand. Protecting the gorillas' health comes first.",
    ],
    where: ["rwanda", "volcanoes-national-park", "uganda", "bwindi-impenetrable-forest"],
    tone: "bg-teal",
    image: "/images/hero-gorilla-silverback.jpg",
    alt: "A mountain gorilla sitting among bamboo in Volcanoes National Park",
  },
  {
    slug: "chimpanzee-tracking",
    name: "Chimpanzee tracking",
    tagline: "Fast, loud, curious: our closest relatives at first light",
    intro:
      "Chimpanzees are lively company. Tracking them means following calls through the canopy, then watching a community that is anything but still.",
    story: [
      "Nyungwe Forest in Rwanda and Kibale National Park in Uganda are two of the best places to meet habituated chimpanzee communities. Both are lush, ancient forests alive with monkeys and birds, so even a quiet stretch of the walk is rewarding.",
      "Tracking usually starts before dawn so you reach the chimps while they are active in the fruiting trees. They move quickly and unpredictably, and part of the thrill is the chase: a burst of pant-hoots, a crash of branches, then a clearing where the whole group appears.",
      "We pair tracking with the forest's other highlights, such as the canopy walk in Nyungwe, and with lodges that put the trailhead within minutes.",
    ],
    facts: [
      { label: "Duration", value: "Three to six hours including the walk" },
      { label: "Effort", value: "Moderate; paths can be steep and slippery" },
      { label: "Group size", value: "Small groups led by a ranger and trackers" },
      { label: "Best time", value: "Dry months, though chimps are tracked year-round" },
    ],
    expect: [
      {
        title: "An early start",
        text: "Leave your lodge in the dark, with a packed breakfast, to reach the trailhead at dawn.",
      },
      {
        title: "Following the sound",
        text: "Trackers locate the group by call and nests. Expect a brisk pace and the occasional scramble.",
      },
      {
        title: "Time with the community",
        text: "You can stay with the chimpanzees for a limited time under park rules, photographing from a respectful distance.",
      },
    ],
    tips: [
      "Good grip matters more than anything else. Bring proper hiking boots.",
      "Keep a spare dry layer in your daypack; the forest can be wet at any time of year.",
      "A fast lens, or a phone with a good low-light mode, helps in shaded forest.",
    ],
    where: ["nyungwe-forest", "kibale-national-park", "uganda"],
    tone: "bg-slate",
    image: "/images/uganda-chimpanzee.jpeg",
    alt: "A chimpanzee sitting among green leaves in the forest",
  },
  {
    slug: "golden-monkey-trekking",
    name: "Golden monkey trekking",
    tagline: "A playful, endangered primate of the bamboo forest",
    intro:
      "Golden monkeys are quick, curious and strikingly coloured, and they are found only in the high bamboo forests of the Virunga massif. It is a gentler outing than a gorilla trek and a joy to photograph.",
    story: [
      "Golden monkeys live in large, energetic troops in the bamboo zone of Volcanoes National Park. They are an endangered species, so seeing them in the wild is a privilege as well as a pleasure.",
      "The walk is usually shorter and less steep than a gorilla trek, which makes it a natural second activity or a good option for travellers who prefer an easier day. The troop is constantly moving, so you see feeding, grooming and plenty of play.",
    ],
    facts: [
      { label: "Duration", value: "Two to four hours including the walk" },
      { label: "Effort", value: "Easy to moderate" },
      { label: "Group size", value: "Small guided groups" },
      { label: "Best time", value: "Year-round; drier months are more comfortable" },
    ],
    expect: [
      {
        title: "A short walk",
        text: "Through farmland and into the bamboo, led by park guides who know the troop's range.",
      },
      {
        title: "Close, lively encounters",
        text: "Monkeys leap between stems, feed on bamboo shoots and often come surprisingly close.",
      },
    ],
    tips: [
      "Pair it with a gorilla trek on consecutive days for a full primate itinerary.",
      "Bring a lightweight telephoto or zoom lens for the high branches.",
    ],
    where: ["volcanoes-national-park", "rwanda"],
    tone: "bg-saddle",
    image: "/images/golden-monkey.jpeg",
    alt: "A golden monkey looking into the camera",
  },
  {
    slug: "big-five-safari",
    name: "Big Five safari",
    tagline: "Savannah, lakes and the return of the rhino",
    intro:
      "Akagera National Park in eastern Rwanda has become one of Africa's conservation success stories, with lions and rhinos reintroduced and the Big Five once again in residence.",
    story: [
      "Akagera is a mosaic of open savannah, papyrus-fringed lakes and wooded hills. Lions were reintroduced in 2015, and black rhinos returned in 2017, with further rhino translocations since, restoring the full Big Five alongside elephants, buffalo and leopards.",
      "Game drives here are designed around you: sunrise drives, a boat safari on Lake Ihema, and a bush dinner under the stars if you like. The park is compact, so you can see a great deal without long days in the vehicle.",
      "Akagera pairs beautifully with a gorilla trek. We often build it in as the second half of a short Rwanda journey, a classic mix of forest and savannah.",
    ],
    facts: [
      { label: "Duration", value: "Full-day and half-day drives; two nights recommended" },
      { label: "Effort", value: "Easy; all game viewing is from a vehicle or boat" },
      {
        label: "Wildlife",
        value: "Lion, elephant, buffalo, rhino, leopard, giraffe, hippo and more",
      },
      { label: "Best time", value: "Dry months, June to September, for open viewing" },
    ],
    expect: [
      {
        title: "Dawn game drive",
        text: "The savannah is at its most active in the cool first light, with predators still on the move.",
      },
      {
        title: "Boat safari on the lake",
        text: "Glide past hippos, crocodiles and a long list of water birds on Lake Ihema.",
      },
      {
        title: "Night under the stars",
        text: "Return to a lodge or camp where dinner is served after a sundowner overlooking the plains.",
      },
    ],
    tips: [
      "Wear neutral colours and bring binoculars; sightings are often distant.",
      "Ask us about a private vehicle and a guide who specialises in photography.",
    ],
    where: ["akagera-national-park", "rwanda"],
    tone: "bg-saddle",
    image: "/images/akagera-elephant.jpeg",
    alt: "An elephant walking across the Akagera savannah",
  },
  {
    slug: "canopy-walk",
    name: "Nyungwe canopy walk",
    tagline: "Walk through the treetops of an ancient rainforest",
    intro:
      "A suspended walkway carries you high above the forest floor, among the crowns of trees that have stood for centuries, with the whole rainforest spread out below.",
    story: [
      "Nyungwe is one of Africa's oldest and best-preserved montane rainforests, rich in primates, birds and orchids. The canopy walkway is its signature attraction: a narrow, secure bridge that lets you look down on the treetops, and across to distant hills.",
      "The walk is gentle and not long, but the height is real. Go early in the morning, when mist hangs in the valleys and birdsong is at its peak. It sits well alongside chimpanzee tracking and tea-plantation visits.",
    ],
    facts: [
      { label: "Duration", value: "About two hours including the approach" },
      { label: "Effort", value: "Easy; comfortable with heights is helpful" },
      { label: "Best time", value: "Early morning, and the dry months for clear views" },
    ],
    expect: [
      {
        title: "A forest approach",
        text: "A short trail from the trailhead, with a guide pointing out birds, trees and primates.",
      },
      {
        title: "The walkway",
        text: "A narrow bridge suspended among the canopy, in small groups, with space to pause and look out.",
      },
    ],
    tips: [
      "Early morning gives the best light and the most birdsong.",
      "Keep your phone on a wrist strap or in a zipped pocket.",
    ],
    where: ["nyungwe-forest", "rwanda"],
    tone: "bg-teal",
    image: "/images/nyungwe-canopy-walk.jpeg",
    alt: "A canopy walkway suspended above the Nyungwe rainforest",
  },
  {
    slug: "cultural-encounters",
    name: "Cultural encounters",
    tagline: "Dance, craft and conversation with the people of the hills",
    intro:
      "The country's people are as much a reason to travel as its wildlife. We open doors to performances, workshops and village visits that are respectful, informed and run by the community itself.",
    story: [
      "Rwanda's cultural life is rich with dance, drumming, basketry and storytelling. Intore dancers perform a stirring display of strength and grace, while community-led visits let you try local crafts, taste traditional food and hear first-hand how tourism supports villages near the parks.",
      "In Kigali, we weave in the Kigali Genocide Memorial, which tells the story of 1994 with dignity and care, and which many guests find essential for understanding the country's recovery. Galleries, coffee houses and Kimironko Market show the modern city.",
      "Every cultural experience we arrange is chosen to ensure fair payment and genuine connection, rather than a staged show.",
    ],
    facts: [
      { label: "Duration", value: "One to four hours, depending on the activity" },
      { label: "Effort", value: "Easy" },
      { label: "Best time", value: "Year-round" },
    ],
    expect: [
      {
        title: "Intore dance",
        text: "A performance by dancers in traditional costume, with the chance to join in.",
      },
      {
        title: "Community visits",
        text: "Meet farmers, artisans and cooperatives, and learn about daily life in the hills.",
      },
      {
        title: "Kigali",
        text: "The Genocide Memorial, galleries and markets, with a guide who can frame what you see.",
      },
    ],
    tips: [
      "Ask permission before photographing people, and allow time for conversation.",
      "Dress modestly at memorials, and allow quiet time afterwards.",
    ],
    where: ["rwanda", "kigali"],
    tone: "bg-saddle",
    image: "/images/intore-dancers.jpeg",
    alt: "Intore dancers performing in traditional Rwandan costume",
  },
  {
    slug: "lake-kivu-retreats",
    name: "Lake Kivu retreats",
    tagline: "Slow days on one of Africa's great lakes",
    intro:
      "After the intensity of a trek, Lake Kivu is the exhale. Calm water, green hills and unhurried days, with just enough to do if you want to.",
    story: [
      "Lake Kivu lies along Rwanda's western border, ringed by terraced hills and small peninsulas. The towns of Rubavu, Karongi and Rusizi each have their own character, and the Congo Nile Trail runs along the shore for those who like walking or cycling.",
      "We arrange lakeside villas and quiet lodges, kayaking and boat trips to the islands, and spa time, so that your journey ends with rest rather than a rush to the airport.",
    ],
    facts: [
      { label: "Duration", value: "Two to four nights is ideal" },
      { label: "Effort", value: "Easy; walk or kayak as much as you like" },
      { label: "Best time", value: "Year-round" },
    ],
    expect: [
      {
        title: "On the water",
        text: "Kayaking, paddleboarding and boat trips at sunrise or sunset.",
      },
      {
        title: "On the shore",
        text: "Coffee-farm visits, lakeside walks and long lunches overlooking the hills.",
      },
    ],
    tips: [
      "Add Lake Kivu at the end of the journey, after the early starts of the parks.",
      "Swimming conditions vary, so ask your host before entering the water.",
    ],
    where: ["lake-kivu", "rwanda"],
    tone: "bg-teal",
  },
  {
    slug: "photographic-safaris",
    name: "Photographic safaris",
    tagline: "Time, light and a vehicle built for the shot",
    intro:
      "For photographers, we plan around the light rather than the clock: private vehicles, long sessions with a single subject and guides who understand how to position for a picture.",
    story: [
      "A good wildlife photograph is often a matter of patience. We arrange vehicles with roof hatches and bean-bag mounts, schedule drives for the golden hours and give you the flexibility to stay with an animal as long as the sighting rewards it.",
      "In the primate forests, light is the challenge: deep shade, fast subjects and mist. We pair guides who know the families and recommend kit that works in those conditions, from fast prime lenses to waterproof covers.",
    ],
    facts: [
      { label: "Duration", value: "Any length; most guests add two to four extra days" },
      { label: "Effort", value: "Easy to moderate" },
      { label: "Best time", value: "Dry months for open savannah; any season for forest" },
    ],
    expect: [
      {
        title: "Private vehicle and guide",
        text: "Your own vehicle, so you can set the pace and choose where to stop.",
      },
      {
        title: "Planning around light",
        text: "Dawn and dusk drives, with flexible meal times and packed breakfasts.",
      },
    ],
    tips: [
      "Bring spare batteries and cards; cold mornings drain them faster.",
      "Tell us what you want to shoot, and we will shape the days around it.",
    ],
    where: ["akagera-national-park", "masai-mara", "serengeti", "tarangire-national-park"],
    tone: "bg-slate",
    image: "/images/elephant-dust-bath.jpeg",
    alt: "An elephant throwing red dust over its back",
  },
  {
    slug: "honeymoons-and-celebrations",
    name: "Honeymoons and celebrations",
    tagline: "A once-in-a-lifetime trip for a once-in-a-lifetime moment",
    intro:
      "Weddings, anniversaries and milestone birthdays deserve a journey designed around the people celebrating. We handle the surprises so you can simply enjoy them.",
    story: [
      "We pair the wild with the intimate: a gorilla trek in the morning, a private candlelit dinner on the lodge terrace that night, and a few quiet days by the lake or on a beach to follow.",
      "Tell us what is being celebrated and what you would like to feel. We arrange the small things, such as flowers, a cake, a private guide or a vehicle waiting at the end of a long day.",
    ],
    facts: [
      { label: "Duration", value: "Usually seven to twelve days" },
      { label: "Effort", value: "Your choice, from gentle to adventurous" },
      { label: "Best time", value: "Dry months for wildlife; any season for beaches" },
    ],
    expect: [
      {
        title: "Private touches",
        text: "Candlelit dinners, in-room spa treatments and private transfers between each stay.",
      },
      {
        title: "A balanced pace",
        text: "Wildlife days followed by rest, so neither of you is exhausted at the end.",
      },
    ],
    tips: [
      "Share the date and any dietary needs when you inquire, so surprises are planned early.",
      "Ask about adding a few nights on the Indian Ocean coast.",
    ],
    where: ["rwanda", "tanzania", "zanzibar", "kenya"],
    tone: "bg-teal",
  },
];

export const getExperience = (slug: string) => experiences.find((e) => e.slug === slug);
