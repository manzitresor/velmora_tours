import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CtaBand } from "@/components/sections/cta";
import { JourneyCard } from "@/components/sections/journey-card";
import { StickyBar } from "@/components/sections/sticky-bar";
import { ImageHero } from "@/components/ui/image-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { journeys, getJourney } from "@/content/journeys";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return journeys.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journeys/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const j = getJourney(slug);
  if (!j) return {};
  return {
    title: `${j.title} — ${j.days} days in ${j.destination}`,
    description: j.summary + " " + j.description.slice(0, 100),
    alternates: { canonical: `/journeys/${j.slug}` },
  };
}

export default async function JourneyPage({ params }: PageProps<"/journeys/[slug]">) {
  const { slug } = await params;
  const j = getJourney(slug);
  if (!j) notFound();
  const more = journeys.filter((x) => x.slug !== j.slug).slice(0, 4);
  const facts = [
    { label: "Destination", value: j.destination },
    { label: "Length", value: `${j.days} days` },
    { label: "Style", value: "Private and fully bespoke" },
    { label: "From", value: "[YOUR PRICE] per person" },
  ];

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: j.title,
          description: j.description,
          url: absoluteUrl(`/journeys/${j.slug}`),
          touristType: "Luxury travellers",
          itinerary: {
            "@type": "ItemList" as const,
            itemListElement: j.itinerary.map((i, n) => ({
              "@type": "ListItem" as const,
              position: n + 1,
              name: `${i.day}: ${i.title}`,
              description: i.text,
            })),
          },
        }}
      />
      <ImageHero full image={j.image} alt={j.alt} tone={j.tone} title={j.title} text={j.summary} />

      <div>
        <Container className="pt-8">
          <Breadcrumbs items={[{ label: "Journeys", href: "/journeys" }, { label: j.title }]} />
        </Container>

        <Container className="flex flex-col gap-20 py-20 md:gap-28 md:py-24">
          <section className="grid gap-14 lg:grid-cols-12">
            <div className="text-slate flex flex-col gap-6 text-lg lg:col-span-6">
              <h2 className="text-abyss text-4xl">The journey</h2>
              <p>{j.description}</p>
            </div>
            <dl className="lg:col-span-5 lg:col-start-8">
              {facts.map((f) => (
                <div key={f.label} className="border-line border-b py-4 first:pt-0">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="itinerary" className="flex flex-col gap-8">
            <h2 className="text-4xl">Day by day</h2>
            <ol className="flex flex-col">
              {j.itinerary.map((i) => (
                <li
                  key={i.day}
                  className="border-line grid gap-2 border-t py-8 md:grid-cols-12 md:gap-8"
                >
                  <p className="eyebrow md:col-span-2 md:pt-1.5">{i.day}</p>
                  <h3 className="text-2xl font-normal md:col-span-4">{i.title}</h3>
                  <p className="text-slate md:col-span-6">{i.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="included" className="flex flex-col gap-8">
            <h2 className="text-4xl">What is included</h2>
            <ul className="grid gap-x-20 md:grid-cols-2">
              {j.includes.map((x) => (
                <li key={x} className="border-line flex items-center gap-4 border-b py-4">
                  <Check aria-hidden className="text-saddle size-5 shrink-0" strokeWidth={1.5} />
                  {x}
                </li>
              ))}
            </ul>
          </section>

          <section id="more" className="flex flex-col gap-10">
            <h2 className="text-4xl">Other journeys</h2>
            <div className="reveal-stagger grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {more.map((x) => (
                <JourneyCard key={x.slug} journey={x} />
              ))}
            </div>
          </section>
        </Container>

        <StickyBar
          title={j.title}
          place={`${j.destination}, ${j.days} days`}
          links={[
            { label: "Itinerary", href: "#itinerary" },
            { label: "Included", href: "#included" },
            { label: "Other journeys", href: "#more" },
          ]}
          cta="Enquire"
        />
      </div>
      <CtaBand />
    </main>
  );
}
