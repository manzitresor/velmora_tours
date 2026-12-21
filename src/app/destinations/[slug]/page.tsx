import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { ImageHero } from "@/components/ui/image-hero";
import { JourneyCard } from "@/components/sections/journey-card";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { destinations, getDestination } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { ExperienceCard } from "@/components/sections/experience-card";
import { journeys } from "@/content/journeys";
import { absoluteUrl } from "@/lib/site";

// Every slug is known at build time, so these routes are fully prerendered.
export const instant = false;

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
      <ImageHero
        image={d.image}
        alt={d.alt}
        tone={d.tone}
        top={
          <Breadcrumbs
            light
            items={[
              { label: "Destinations", href: "/destinations" },
              ...(d.country
                ? [{ label: d.country, href: `/destinations/${d.country.toLowerCase()}` }]
                : []),
              { label: d.name },
            ]}
          />
        }
        eyebrow={d.country ?? "East Africa"}
        title={d.name}
        text={d.tagline}
        primary={{ label: `Plan a ${d.name} journey`, href: "/contact" }}
        secondary={{ label: "All destinations", href: "/destinations" }}
        facts={[
          { label: "Best time", value: d.bestTime },
          { label: "Where", value: d.country ? `${d.name}, ${d.country}` : "East Africa" },
          { label: "Highlights", value: `${d.highlights.length} signature moments` },
        ]}
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-slate text-xl">{d.intro}</p>
            <p className="border-line text-slate mt-8 border-t pt-6 text-sm">
              <span className="eyebrow mr-3">Best time</span>
              {d.bestTime}
            </p>
            <ButtonLink href="/contact" className="mt-8">
              Plan a {d.name} journey
            </ButtonLink>
          </div>
          <ul className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {d.highlights.map((h) => (
              <li key={h.title} className="bg-sand flex flex-col gap-3 rounded-3xl p-7">
                <h2 className="text-xl">{h.title}</h2>
                <p className="text-slate">{h.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {places.length ? (
        <section className="bg-sand py-20">
          <Container className="flex flex-col gap-10">
            <h2 className="text-3xl">Places in {d.name}</h2>
            <ul className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((x) => (
                <li
                  key={x.slug}
                  className="group bg-ivory relative flex flex-col gap-2 rounded-3xl p-7"
                >
                  <h3 className="text-xl">
                    <Link href={`/destinations/${x.slug}`} className="after:absolute after:inset-0">
                      {x.name}
                    </Link>
                  </h3>
                  <p className="text-slate">{x.tagline}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {things.length ? (
        <section className="py-20">
          <Container className="flex flex-col gap-10">
            <h2 className="text-3xl">Things to do</h2>
            <div className="reveal-stagger grid gap-8 md:grid-cols-3">
              {things.slice(0, 3).map((e) => (
                <ExperienceCard key={e.slug} experience={e} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {related.length ? (
        <section className="bg-sand py-20">
          <Container className="flex flex-col gap-10">
            <h2 className="text-3xl">Journeys in {country}</h2>
            <div className="reveal-stagger grid gap-8 md:grid-cols-3">
              {related.map((j) => (
                <JourneyCard key={j.slug} journey={j} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
      <CtaBand />
    </main>
  );
}
