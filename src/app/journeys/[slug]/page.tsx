import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ImageHero } from "@/components/ui/image-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { journeys, getJourney } from "@/content/journeys";
import { absoluteUrl } from "@/lib/site";

// Every slug is known at build time, so these routes are fully prerendered.
export const instant = false;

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
      <ImageHero
        image={j.image}
        alt={j.alt}
        tone={j.tone}
        eyebrow={`${j.destination} · ${j.days} days`}
        title={j.title}
        text={j.summary}
        primary={{ label: "Enquire about this journey", href: "/contact" }}
        secondary={{ label: "View itinerary", href: "#itinerary" }}
        facts={[
          { label: "Destination", value: j.destination },
          { label: "Duration", value: `${j.days} days` },
          { label: "Style", value: "Private and fully bespoke" },
          { label: "Hosted by", value: "Your personal designer" },
        ]}
      />

      <section className="py-20">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-10 lg:col-span-8">
            <p className="text-slate text-xl">{j.description}</p>
            <h2 id="itinerary" className="scroll-mt-28 text-3xl">
              Itinerary
            </h2>
            <ol className="flex flex-col">
              {j.itinerary.map((i) => (
                <li
                  key={i.day}
                  className="border-line grid gap-2 border-t py-6 md:grid-cols-[9rem_1fr] md:gap-8"
                >
                  <p className="eyebrow">{i.day}</p>
                  <div>
                    <h3 className="text-xl">{i.title}</h3>
                    <p className="text-slate mt-2">{i.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="bg-sand flex h-fit flex-col gap-6 p-8 lg:col-span-4">
            <h2 className="text-xl">Included</h2>
            <ul className="text-slate flex flex-col gap-2">
              {j.includes.map((x) => (
                <li key={x} className="flex gap-3">
                  <span aria-hidden className="text-gold">
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <p className="border-line text-slate border-t pt-4 text-sm">
              From <strong className="font-display text-abyss text-xl">[YOUR PRICE]</strong> per
              person
            </p>
            <ButtonLink href="/contact" variant="brown">
              Send inquiry
            </ButtonLink>
          </aside>
        </Container>
      </section>
    </main>
  );
}
