import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { JourneyCard } from "@/components/sections/journey-card";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { destinations, getDestination } from "@/content/destinations";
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
  const related = journeys.filter((j) => j.destination.includes(d.name));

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
      <section className="relative flex min-h-[28rem] items-end overflow-hidden text-white">
        <Photo
          src={d.image}
          alt={d.alt}
          tone={d.tone}
          label="Photo"
          priority
          className="absolute inset-0"
        />
        <div aria-hidden className="from-abyss/85 to-abyss/10 absolute inset-0 bg-linear-to-t" />
        <Container className="relative pb-16">
          <p className="eyebrow text-gold-light">Destination</p>
          <h1 className="mt-3 text-4xl md:text-6xl">{d.name}</h1>
          <p className="mt-4 text-lg text-white/85">{d.tagline}</p>
        </Container>
      </section>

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
              <li
                key={h.title}
                className="border-saddle bg-sand flex flex-col gap-3 border-t-2 p-7"
              >
                <h2 className="text-xl">{h.title}</h2>
                <p className="text-slate">{h.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {related.length ? (
        <section className="bg-sand py-20">
          <Container className="flex flex-col gap-10">
            <h2 className="text-3xl">Journeys in {d.name}</h2>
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
