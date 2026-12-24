import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { ImageHero } from "@/components/ui/image-hero";
import { ExperienceCard } from "@/components/sections/experience-card";
import { StickyBar } from "@/components/sections/sticky-bar";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { destinations } from "@/content/destinations";
import { experiences, getExperience } from "@/content/experiences";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/experiences/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = getExperience(slug);
  if (!e) return {};
  return {
    title: e.name,
    description: `${e.tagline}. ${e.intro}`.slice(0, 158),
    alternates: { canonical: `/experiences/${e.slug}` },
  };
}

export default async function ExperiencePage({ params }: PageProps<"/experiences/[slug]">) {
  const { slug } = await params;
  const e = getExperience(slug);
  if (!e) notFound();
  const places = destinations.filter((d) => e.where.includes(d.slug));
  const more = experiences.filter((x) => x.slug !== e.slug).slice(0, 4);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: e.name,
          description: e.intro,
          url: absoluteUrl(`/experiences/${e.slug}`),
        }}
      />
      <ImageHero full image={e.image} alt={e.alt} tone={e.tone} title={e.name} text={e.tagline} />

      <div>
        <Container className="pt-8">
          <Breadcrumbs
            items={[{ label: "Experiences", href: "/experiences" }, { label: e.name }]}
          />
        </Container>

        <Container className="flex flex-col gap-20 py-20 md:gap-28 md:py-24">
          <section className="grid gap-14 lg:grid-cols-12">
            <div className="text-slate flex flex-col gap-6 text-lg lg:col-span-6">
              <h2 className="text-abyss text-3xl leading-snug">{e.intro}</h2>
              {e.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="lg:col-span-5 lg:col-start-8">
              {e.facts.map((f) => (
                <div key={f.label} className="border-line border-b py-4 first:pt-0">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="what-to-expect" className="flex flex-col gap-8">
            <h2 className="text-4xl">What to expect</h2>
            <ol className="flex flex-col">
              {e.expect.map((x, i) => (
                <li
                  key={x.title}
                  className="border-line grid gap-2 border-t py-8 md:grid-cols-12 md:gap-8"
                >
                  <p className="eyebrow md:col-span-2 md:pt-1.5">Step {i + 1}</p>
                  <h3 className="text-2xl font-normal md:col-span-4">{x.title}</h3>
                  <p className="text-slate md:col-span-6">{x.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="good-to-know" className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl">Good to know</h2>
              <ul className="text-slate marker:text-saddle flex list-disc flex-col gap-3 pl-5 text-lg">
                {e.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            {places.length ? (
              <div className="flex flex-col gap-6">
                <h2 className="text-4xl">Where it happens</h2>
                <ul className="flex flex-col">
                  {places.map((d) => (
                    <li key={d.slug} className="border-line border-b first:border-t">
                      <Link
                        href={`/destinations/${d.slug}`}
                        className="group hover:text-saddle flex items-center justify-between gap-4 py-5 transition-colors"
                      >
                        <span>
                          <span className="block font-semibold">{d.name}</span>
                          <span className="text-slate text-[15px]">{d.tagline}</span>
                        </span>
                        <ChevronRight
                          aria-hidden
                          className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          <section id="more" className="flex flex-col gap-10">
            <h2 className="text-4xl">More experiences</h2>
            <div className="reveal-stagger grid grid-cols-2 gap-x-5 gap-y-9 md:gap-x-7 lg:grid-cols-4">
              {more.map((x) => (
                <ExperienceCard key={x.slug} experience={x} brief />
              ))}
            </div>
          </section>
        </Container>

        <StickyBar
          title={e.name}
          place={[...new Set(places.map((d) => d.country ?? d.name))].join(", ") || "East Africa"}
          links={[
            { label: "What to expect", href: "#what-to-expect" },
            { label: "Good to know", href: "#good-to-know" },
            { label: "More experiences", href: "#more" },
          ]}
          cta="Enquire"
        />
      </div>
      <CtaBand />
    </main>
  );
}
