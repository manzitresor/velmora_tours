export type FaqGroup = {
  title: string;
  items: { q: string; a: string }[];
};

export const faqGroups: FaqGroup[] = [
  {
    title: "Planning your journey",
    items: [
      {
        q: "How far ahead should I book?",
        a: "Ideally six to twelve months for the dry seasons (June to September and December to February), because gorilla permits and the best lodges sell out. Shorter notice is sometimes possible, so ask us.",
      },
      {
        q: "Are your journeys fixed packages?",
        a: "No. The journeys on our site are starting points. Your designer reshapes the route, pace, stays and activities around you.",
      },
      {
        q: "Can you combine several countries?",
        a: "Yes. Rwanda, Uganda, Kenya and Tanzania combine well. We arrange internal flights, border crossings and transfers so the journey feels like one.",
      },
      {
        q: "What is included in the price?",
        a: "Each journey lists what is included, usually accommodation, private transport and guides, park fees, permits and meals. International flights and personal expenses are normally extra, and we will confirm this in your proposal.",
      },
    ],
  },
  {
    title: "Gorillas and wildlife",
    items: [
      {
        q: "How long do we spend with the gorillas?",
        a: "One hour with the family once you reach them. The trek to find them can take from under an hour to several hours, depending on where they are that day.",
      },
      {
        q: "How fit do I need to be?",
        a: "Moderate fitness is enough for most treks, and porters can help carry bags and assist on steep sections. Tell us about any concerns, and we will request a family that suits your pace.",
      },
      {
        q: "What is the minimum age?",
        a: "Visitors must be at least 15 years old to trek gorillas. Other activities, such as safaris and cultural visits, welcome younger children.",
      },
      {
        q: "Can I see gorillas in the wet season?",
        a: "Yes. Trekking runs all year. Trails can be muddier and rain gear is essential, but crowds are thinner and the forest is at its greenest.",
      },
    ],
  },
  {
    title: "Practicalities",
    items: [
      {
        q: "Do I need a visa?",
        a: "Most travellers can get a visa on arrival or online. Requirements vary by nationality and change, so we confirm for your passport. See our visas and entry guide.",
      },
      {
        q: "Is it safe?",
        a: "Rwanda is widely regarded as one of Africa's safest and cleanest countries, and our journeys are hosted by experienced guides. We monitor conditions throughout your trip and are reachable around the clock.",
      },
      {
        q: "What vaccinations do I need?",
        a: "This depends on your health and itinerary. Speak to a doctor or travel clinic six to eight weeks before departure. A yellow fever certificate may be required in some circumstances.",
      },
      {
        q: "Do you cater for dietary needs?",
        a: "Yes. Tell us about allergies and preferences, and we will inform every lodge and guide in advance.",
      },
    ],
  },
  {
    title: "Booking and support",
    items: [
      {
        q: "How do I start?",
        a: "Send an inquiry through our contact page. A travel designer replies within 24 hours with a first sketch of your journey.",
      },
      {
        q: "What happens if I need to change something?",
        a: "Speak to your designer. Changes are handled personally, and we will explain any cost implications before anything is confirmed.",
      },
      {
        q: "Is there support during my trip?",
        a: "Yes. You have a direct line to Velmora around the clock, and your guides and lodge hosts are briefed on every detail of your itinerary.",
      },
    ],
  },
];
