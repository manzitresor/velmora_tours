import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Where you will stay",
  description:
    "Forest lodges, lakeside villas, safari camps and city hotels: the kinds of stays we choose for Velmora journeys.",
  alternates: { canonical: "/stays" },
};

const stays = [
  {
    name: "Forest lodges",
    text: "Tucked on the edge of the national parks, with private villas, open fires and views over the volcanoes or rainforest. Ideal for gorilla and chimpanzee treks, because the trailhead is minutes away.",
    best: "Volcanoes, Nyungwe, Bwindi",
    image: "/images/rwanda-forest-lodge.jpeg",
    alt: "Thatched forest lodge among the hills of Rwanda at dusk",
    tone: "bg-teal",
  },
  {
    name: "Safari camps",
    text: "Canvas and timber suites on the savannah, with outdoor showers, guided drives and dinners under the stars. Intimate, atmospheric and close to the wildlife.",
    best: "Akagera, Serengeti, Masai Mara",
    image: "/images/akagera-savannah.jpg",
    alt: "Open savannah in Akagera National Park",
    tone: "bg-saddle",
  },
  {
    name: "Lakeside villas",
    text: "Private houses and small hotels on the shores of Lake Kivu, with gardens, jetties and long lunches. The ideal way to end a journey.",
    best: "Lake Kivu",
    tone: "bg-slate",
  },
  {
    name: "City hotels",
    text: "Comfortable, characterful hotels in Kigali and Nairobi for the first and last nights, chosen for quiet rooms, good food and easy airport transfers.",
    best: "Kigali, Nairobi, Arusha",
    tone: "bg-teal",
  },
];

const criteria = [
  {
    title: "Location first",
    text: "Close to the trailhead or the best game viewing, so you spend your time in the wild, not on the road.",
  },
  {
    title: "Genuinely hosted",
    text: "Managers and guides who know your plans, and anticipate rather than ask.",
  },
  {
    title: "Good food",
    text: "Kitchens that cook with local produce and handle dietary needs without fuss.",
  },
  {
    title: "Responsible",
    text: "Local employment, careful use of water and energy, and a real contribution to the community.",
  },
];

export default function StaysPage() {
  return (
    <main>
      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Stays"
            title="Where you will sleep"
            text="We choose only places we know and trust. Your designer recommends specific lodges and camps for your dates and budget."
          />
          <ul className="reveal-stagger grid gap-x-8 gap-y-14 md:grid-cols-2">
            {stays.map((s) => (
              <li key={s.name} className="flex flex-col gap-4">
                <Photo
                  src={s.image}
                  alt={s.alt}
                  tone={s.tone}
                  label="Photo"
                  className="aspect-3/2"
                />
                <h2 className="text-2xl">{s.name}</h2>
                <p className="text-slate">{s.text}</p>
                <p className="text-sm">
                  <span className="eyebrow mr-3">Best for</span>
                  {s.best}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-sand py-20">
        <Container className="flex flex-col gap-10">
          <h2 className="text-3xl">What we look for</h2>
          <ul className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {criteria.map((c) => (
              <li
                key={c.title}
                className="border-saddle bg-ivory flex flex-col gap-3 border-t-2 p-7"
              >
                <h3 className="text-xl">{c.title}</h3>
                <p className="text-slate">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
