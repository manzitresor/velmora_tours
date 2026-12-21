import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { ArrowDot, PillLink } from "@/components/ui/pill-link";
import { SectionHeading, Stars } from "@/components/ui/section-heading";
import { JourneyCard } from "@/components/sections/journey-card";
import { ExperienceCard } from "@/components/sections/experience-card";
import { GuideCard } from "@/components/sections/guide-card";
import { PostCard } from "@/components/sections/post-card";
import { FaqList } from "@/components/sections/faq-list";
import { CtaBand } from "@/components/sections/cta";
import { destinations } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { faqGroups } from "@/content/faq";
import { guides } from "@/content/guide";
import { journeys } from "@/content/journeys";
import { posts } from "@/content/posts";
import { promises, testimonials } from "@/content/testimonials";
import { site } from "@/lib/site";

const moments = [
  { src: "/images/golden-monkey.jpeg", alt: "A golden monkey looking into the camera" },
  {
    src: "/images/colobus-monkeys.jpeg",
    alt: "Two colobus monkeys perched on a branch in Nyungwe",
  },
  { src: "/images/elephant-dust-bath.jpeg", alt: "An elephant throwing red dust over its back" },
  {
    src: "/images/intore-dancers.jpeg",
    alt: "Intore dancers in a traditional Rwandan performance",
  },
];

const steps = [
  {
    n: "01",
    title: "Listen",
    text: "A short conversation about what you love, who is travelling and how you like to move.",
  },
  {
    n: "02",
    title: "Design",
    text: "Within 24 hours, a first sketch of your journey, refined with you until it feels right.",
  },
  {
    n: "03",
    title: "Host",
    text: "Private guides, seamless transfers and a designer reachable around the clock.",
  },
  {
    n: "04",
    title: "Remember",
    text: "A thoughtful farewell and the small details that make a journey last.",
  },
];

export default function HomePage() {
  const countries = destinations.filter((d) => d.kind !== "place");
  const featured = journeys.slice(0, 3);
  const faqs = faqGroups.flatMap((g) => g.items).slice(0, 6);

  return (
    <main>
      <section className="relative overflow-hidden pt-8 pb-20 md:pt-14 md:pb-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,38rem)_minmax(0,1fr)] lg:gap-10">
          <div className="enter flex flex-col items-center gap-7 text-center lg:col-start-2 lg:row-start-1">
            <Stars className="text-gold" />
            <h1 className="text-4xl md:text-6xl">
              Beyond Travel,
              <br />
              <span className="text-gold">Into Luxury.</span>
            </h1>
            <p className="text-slate max-w-xl text-lg">
              Bespoke journeys through East Africa&rsquo;s wildest and most beautiful places,
              designed around you and hosted from first call to final transfer.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <ButtonLink href="/journeys" variant="gold">
                Explore journeys
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Tailor your trip
              </ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:contents">
            <Photo
              src="/images/hero-gorilla-silverback.jpg"
              alt="A mountain gorilla sitting among bamboo in Volcanoes National Park"
              tone="bg-teal"
              priority
              sizes="(min-width:1024px) 28vw, 45vw"
              className="aspect-4/5 lg:col-start-1 lg:row-start-1 lg:-mt-8 lg:self-start"
            />
            <Photo
              src="/images/akagera-elephant.jpeg"
              alt="An elephant walking across the Akagera savannah"
              tone="bg-saddle"
              sizes="(min-width:1024px) 28vw, 45vw"
              className="aspect-4/5 translate-y-6 lg:col-start-3 lg:row-start-1 lg:mt-24 lg:translate-y-0 lg:self-end"
            />
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Why Velmora"
            title="Excellence, hosted personally"
            text="Every journey should be as unique as you are. We listen first, then design something that feels entirely your own."
          />
          <ul className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => (
              <li key={p.title} className="bg-sand flex flex-col gap-3 rounded-3xl p-8">
                <p className="eyebrow">{p.kicker}</p>
                <h3 className="text-xl">{p.title}</h3>
                <p className="text-slate">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-sand py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Destinations" title="Places worth the long way round" />
            <PillLink href="/destinations">All destinations</PillLink>
          </div>
          <ul className="reveal-stagger grid gap-6 md:grid-cols-2">
            {countries.map((d) => (
              <li
                key={d.slug}
                className="group relative min-h-96 overflow-hidden rounded-3xl text-white"
              >
                <Photo
                  src={d.image}
                  alt={d.alt}
                  tone={d.tone}
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="from-abyss/85 absolute inset-0 bg-linear-to-t to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-8">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl">
                      <Link
                        href={`/destinations/${d.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {d.name}
                      </Link>
                    </h3>
                    <p className="text-white/85">{d.tagline}</p>
                  </div>
                  <ArrowDot />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Experiences"
              title="Moments worth travelling for"
              text="Time with gorillas, chimpanzees and the Big Five, wrapped in culture, forest and lake."
            />
            <PillLink href="/experiences">All experiences</PillLink>
          </div>
          <div className="reveal-stagger grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.slice(0, 6).map((e) => (
              <ExperienceCard key={e.slug} experience={e} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Signature journeys"
              title="Three ways to begin"
              text="Each one is a starting point, never a package. Your designer reshapes every detail."
            />
            <PillLink href="/journeys">All journeys</PillLink>
          </div>
          <div className="reveal-stagger grid gap-8 md:grid-cols-3">
            {featured.map((j) => (
              <JourneyCard key={j.slug} journey={j} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="How it works"
            title="From first call to final transfer"
            text="One designer, one conversation and a journey that is entirely yours."
          />
          <ol className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st) => (
              <li key={st.n} className="border-line flex flex-col gap-3 border-t pt-6">
                <span className="font-display text-gold text-3xl">{st.n}</span>
                <h3 className="text-xl">{st.title}</h3>
                <p className="text-slate">{st.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-sand py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Wild encounters" title="Moments you carry home" />
          <ul className="reveal-stagger grid grid-cols-2 gap-4 md:grid-cols-4">
            {moments.map((m) => (
              <li key={m.src}>
                <Photo
                  src={m.src}
                  alt={m.alt}
                  sizes="(min-width:768px) 25vw, 50vw"
                  className="aspect-3/4"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-abyss mx-3 rounded-3xl py-24 text-white md:mx-4">
        <Container className="flex flex-col gap-12">
          <SectionHeading light eyebrow="Guest voices" title="Loved by travellers" />
          <div className="reveal-stagger grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={i} className="bg-teal flex flex-col gap-5 rounded-3xl p-8">
                <Stars className="text-gold-light" />
                <blockquote className="text-lg">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="flex flex-col">
                  <span className="font-display uppercase">{t.name}</span>
                  <span className="text-gold-light text-sm">{t.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="The Journal" title="Stories from the field" />
            <PillLink href="/journal">Read the journal</PillLink>
          </div>
          <div className="reveal-stagger grid gap-8 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Travel guide"
              title="Plan with confidence"
              text="When to go, what to pack, visas and health, answered plainly."
            />
            <PillLink href="/travel-guide">Full guide</PillLink>
          </div>
          <div className="reveal-stagger grid gap-6 md:grid-cols-3">
            {guides.slice(0, 3).map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="flex max-w-4xl flex-col gap-10">
          <SectionHeading eyebrow="FAQ" title="Good questions" />
          <FaqList items={faqs} />
          <PillLink href="/faq" className="self-start">
            All questions
          </PillLink>
        </Container>
      </section>

      <CtaBand />
      <p className="sr-only">{site.slogan}</p>
    </main>
  );
}
