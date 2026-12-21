import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { ExperienceCard } from "@/components/sections/experience-card";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { destinations } from "@/content/destinations";
import { experiences, getExperience } from "@/content/experiences";
import { absoluteUrl } from "@/lib/site";

// Every slug is known at build time, so these routes are fully prerendered.
export const instant = false;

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
  const more = experiences.filter((x) => x.slug !== e.slug).slice(0, 3);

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
      <section className="bg-abyss relative flex min-h-[26rem] items-end overflow-hidden text-white">
        <Photo
          src={e.image}
          alt={e.alt}
          tone={e.tone}
          label="Photo"
          priority
          className="absolute inset-0"
        />
        <div aria-hidden className="from-abyss/90 to-abyss/20 absolute inset-0 bg-linear-to-t" />
        <Container className="relative flex flex-col gap-4 pt-32 pb-14">
          <Breadcrumbs
            light
            items={[{ label: "Experiences", href: "/experiences" }, { label: e.name }]}
          />
          <h1 className="text-4xl md:text-6xl">{e.name}</h1>
          <p className="max-w-2xl text-lg text-white/85">{e.tagline}</p>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="text-slate flex flex-col gap-6 text-lg lg:col-span-7">
            <p className="text-abyss text-xl">{e.intro}</p>
            {e.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ButtonLink href="/contact" className="mt-2 self-start">
              Plan this experience
            </ButtonLink>
          </div>
          <aside className="bg-sand border-saddle h-fit border-t-2 p-8 lg:col-span-5">
            <h2 className="text-xl">At a glance</h2>
            <dl className="mt-6 flex flex-col gap-5">
              {e.facts.map((f) => (
                <div key={f.label} className="border-line border-b pb-4 last:border-0">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="text-slate mt-1">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Container>
      </section>

      <section className="bg-sand py-20">
        <Container className="flex flex-col gap-10">
          <h2 className="text-3xl">What to expect</h2>
          <ol className="reveal-stagger grid gap-6 md:grid-cols-3">
            {e.expect.map((x, i) => (
              <li
                key={x.title}
                className="border-saddle bg-ivory flex flex-col gap-3 border-t-2 p-7"
              >
                <p className="eyebrow">Step {i + 1}</p>
                <h3 className="text-xl">{x.title}</h3>
                <p className="text-slate">{x.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h2 className="text-3xl">Good to know</h2>
            <ul className="text-slate marker:text-gold flex list-disc flex-col gap-3 pl-6 text-lg">
              {e.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          {places.length ? (
            <div className="flex flex-col gap-5">
              <h2 className="text-3xl">Where it happens</h2>
              <ul className="flex flex-col">
                {places.map((d) => (
                  <li key={d.slug} className="border-line border-b py-4 first:border-t">
                    <Link
                      href={`/destinations/${d.slug}`}
                      className="hover:text-saddle flex items-center justify-between gap-4"
                    >
                      <span className="font-display text-lg uppercase">{d.name}</span>
                      <span className="text-slate text-sm">{d.tagline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </section>

      <section className="bg-sand py-20">
        <Container className="flex flex-col gap-10">
          <h2 className="text-3xl">More experiences</h2>
          <div className="reveal-stagger grid gap-8 md:grid-cols-3">
            {more.map((x) => (
              <ExperienceCard key={x.slug} experience={x} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
