import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { ImageHero } from "@/components/ui/image-hero";
import { JourneyCard } from "@/components/sections/journey-card";
import { DestinationCard } from "@/components/sections/destination-card";
import { Split } from "@/components/sections/split";
import { StickyBar } from "@/components/sections/sticky-bar";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { destinations, getDestination } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { ExperienceCard } from "@/components/sections/experience-card";
import { journeys } from "@/content/journeys";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  return {
    title: `${d.name} luxury travel`,
    description: `${d.tagline}. ${d.intro}`.slice(0, 158),
    alternates: { canonical: `/destinations/${d.slug}` },
  };
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();
  const country = d.country ?? d.name;
  const related = journeys.filter((j) => j.destination.includes(country));
  const things = experiences.filter((e) => e.where.includes(d.slug));
  const places = d.kind === "place" ? [] : destinations.filter((x) => x.country === d.name);
  // A second photo for the introduction, from something on this page that isn't the hero.
  const second = [...things, ...places, ...related].find((x) => x.image && x.image !== d.image);
  const intro = (
    <>
      <p>{d.intro}</p>
      <p className="border-line w-full border-t pt-6">
        <span className="eyebrow block">Best time to visit</span>
        {d.bestTime}
      </p>
    </>
  );

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: d.name,
          description: d.intro,
          url: absoluteUrl(`/destinations/${d.slug}`),
        }}
      />
      <ImageHero full image={d.image} alt={d.alt} tone={d.tone} title={d.name} text={d.tagline} />

      <div>
        <Container className="pt-8">
          <Breadcrumbs
            items={[
              { label: "Destinations", href: "/destinations" },
              ...(d.country
                ? [{ label: d.country, href: `/destinations/${d.country.toLowerCase()}` }]
                : []),
              { label: d.name },
            ]}
          />
        </Container>

        <div className="flex flex-col gap-24 py-20 md:gap-28 md:py-24">
          {second ? (
            <Split
              title="A sense of place"
              image={second.image}
              alt={second.alt}
              tone={second.tone}
            >
              {intro}
            </Split>
          ) : (
            <Container>
              <div className="text-slate flex max-w-2xl flex-col gap-6 text-lg">
                <h2 className="text-abyss text-4xl">A sense of place</h2>
                {intro}
              </div>
            </Container>
          )}

          <section id="highlights">
            <Container className="flex flex-col gap-10">
              <h2 className="text-4xl">Highlights</h2>
              <ul className="reveal-stagger grid gap-x-20 md:grid-cols-2">
                {d.highlights.map((h) => (
                  <li key={h.title} className="border-line flex flex-col gap-2 border-t py-7">
                    <h3 className="font-sans text-lg font-semibold">{h.title}</h3>
                    <p className="text-slate">{h.text}</p>
                  </li>
                ))}
              </ul>
            </Container>
          </section>

          {things.length ? (
            <section id="things-to-do">
              <Container className="flex flex-col gap-10">
                <h2 className="text-4xl">What to see and do in {d.name}</h2>
                <div className="reveal-stagger grid grid-cols-2 gap-x-5 gap-y-9 md:gap-x-7 lg:grid-cols-4">
                  {things.map((e) => (
                    <ExperienceCard key={e.slug} experience={e} brief />
                  ))}
                </div>
              </Container>
            </section>
          ) : null}

          {places.length ? (
            <section id="places">
              <Container className="flex flex-col gap-10">
                <h2 className="text-4xl">Places in {d.name}</h2>
                <div className="reveal-stagger grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                  {places.map((x) => (
                    <DestinationCard key={x.slug} destination={x} />
                  ))}
                </div>
              </Container>
            </section>
          ) : null}

          {related.length ? (
            <section id="journeys">
              <Container className="flex flex-col gap-10">
                <h2 className="text-4xl">Journeys in {country}</h2>
                <div className="reveal-stagger grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                  {related.map((j) => (
                    <JourneyCard key={j.slug} journey={j} />
                  ))}
                </div>
              </Container>
            </section>
          ) : null}
        </div>

        <StickyBar
          title={d.name}
          place={d.country ?? "East Africa"}
          links={[
            { label: "Highlights", href: "#highlights" },
            ...(things.length ? [{ label: "Things to do", href: "#things-to-do" }] : []),
            ...(places.length ? [{ label: "Places", href: "#places" }] : []),
            ...(related.length ? [{ label: "Journeys", href: "#journeys" }] : []),
          ]}
          cta="Plan your trip"
        />
      </div>
      <CtaBand />
    </main>
  );
}
