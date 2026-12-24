import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageHero } from "@/components/ui/image-hero";
import { Photo } from "@/components/ui/photo";
import { CtaBand } from "@/components/sections/cta";
import { promises } from "@/content/testimonials";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Velmora designs bespoke luxury journeys through East Africa, hosted personally from first call to final transfer.",
  alternates: { canonical: "/about" },
};

const steps = [
  {
    n: "01",
    title: "Listen",
    text: "A conversation about how you like to travel: pace, comfort, interests and the moments you hope for.",
  },
  {
    n: "02",
    title: "Design",
    text: "Your designer sketches a route, chooses the lodges and secures permits, then refines it with you.",
  },
  {
    n: "03",
    title: "Host",
    text: "Private guides, seamless transfers and a 24-hour line, so you never wonder what happens next.",
  },
  {
    n: "04",
    title: "Remember",
    text: "We follow up after you return, because the best journeys lead to the next one.",
  },
];

const values = [
  {
    title: "Unhurried",
    text: "We build in space. Fewer stops, more time, and mornings that begin when you want them to.",
  },
  {
    title: "Responsible",
    text: "We favour lodges and guides that employ locally and invest in conservation and communities.",
  },
  {
    title: "Personal",
    text: "One designer from first call to final transfer. No call centres, no hand-offs.",
  },
];

const team = [
  { name: "[TEAM MEMBER]", role: "Founder & travel designer" },
  { name: "[TEAM MEMBER]", role: "Head of experiences" },
  { name: "[TEAM MEMBER]", role: "Guest relations" },
];

export default function AboutPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${site.name}`,
          description: site.description,
          url: `${site.url}/about`,
        }}
      />
      <ImageHero
        image="/images/akagera-savannah.jpg"
        alt="Wildlife on the savannah of Akagera National Park"
        title="Travel, designed with care"
        text="Velmora Luxury Travel creates bespoke journeys across East Africa, each led by a personal travel designer from first conversation to final transfer."
      />

      <section className="py-20 md:py-24">
        <Container className="mx-auto flex max-w-3xl flex-col gap-6">
          <SectionHeading title="Why Velmora exists" />
          <p className="text-slate text-lg">
            [YOUR STORY: who you are, where you are based and why you do this.]
          </p>
          <p className="text-slate text-lg">
            We believe the best journeys are unhurried, responsibly run and entirely personal, so
            that the only thing left for you to do is look up and take it in.
          </p>
        </Container>
      </section>

      <section className="pb-20 md:pb-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading title="Three promises" />
          <ul className="reveal-stagger grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="border-line flex flex-col gap-3 border-t pt-6">
                <h3 className="text-xl">{v.title}</h3>
                <p className="text-slate">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-12">
          <div id="how-it-works" className="scroll-mt-28">
            <SectionHeading title="From first call to final transfer" />
          </div>
          <ol className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="border-line flex flex-col gap-3 border-t pt-6">
                <span aria-hidden className="font-display text-saddle text-4xl font-light">
                  {s.n}
                </span>
                <h3 className="text-xl">{s.title}</h3>
                <p className="text-slate">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-gold py-20 md:py-28">
        <Container className="flex flex-col gap-12">
          <SectionHeading title="What every journey includes" />
          <ul className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => (
              <li key={p.title} className="border-abyss/30 flex flex-col gap-2 border-t pt-6">
                <p className="font-medium">{p.kicker}</p>
                <h3 className="text-xl">{p.title}</h3>
                <p className="text-abyss">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading title="The people behind your journey" />
          <ul className="reveal-stagger grid gap-8 sm:grid-cols-3">
            {team.map((t, i) => (
              <li key={i} className="flex flex-col gap-4">
                <Photo tone="bg-slate" label="Portrait" className="aspect-4/5" />
                <h3 className="text-xl">{t.name}</h3>
                <p className="text-slate">{t.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
