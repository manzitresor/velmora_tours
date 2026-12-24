import {
  BedDouble,
  HeartPulse,
  Leaf,
  Luggage,
  MessagesSquare,
  Phone,
  Stamp,
  Sun,
  Wallet,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ImageHero } from "@/components/ui/image-hero";
import { CtaBand } from "@/components/sections/cta";
import { DestinationCard } from "@/components/sections/destination-card";
import { ExperienceCard } from "@/components/sections/experience-card";
import { Gallery } from "@/components/sections/gallery";
import { InfoRows } from "@/components/sections/info-rows";
import { JourneyCard } from "@/components/sections/journey-card";
import { PostCard } from "@/components/sections/post-card";
import { QuoteBand } from "@/components/sections/quote-band";
import { Split } from "@/components/sections/split";
import { destinations } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { journeys } from "@/content/journeys";
import { posts } from "@/content/posts";
import { testimonials } from "@/content/testimonials";

const gallery = [
  {
    src: "/images/hero-gorilla-silverback.jpg",
    alt: "A mountain gorilla sitting among bamboo in Volcanoes National Park",
  },
  { src: "/images/lion-savannah.jpeg", alt: "A lion walking towards the camera at dusk" },
  { src: "/images/golden-monkey.jpeg", alt: "A golden monkey looking into the camera" },
  {
    src: "/images/akagera-elephant.jpeg",
    alt: "An elephant standing at the water's edge among papyrus",
  },
  {
    src: "/images/colobus-monkeys.jpeg",
    alt: "Two colobus monkeys perched on a branch in Nyungwe",
  },
  {
    src: "/images/intore-dancers.jpeg",
    alt: "Intore dancers in a traditional Rwandan performance",
  },
];

const planning = [
  { label: "When to travel", href: "/travel-guide/best-time-to-visit-east-africa", icon: Sun },
  { label: "Places to stay", href: "/stays", icon: BedDouble },
  { label: "Visas and entry", href: "/travel-guide/visas-and-entry", icon: Stamp },
  { label: "What to pack", href: "/travel-guide/what-to-pack", icon: Luggage },
  { label: "Health and safety", href: "/travel-guide/health-and-safety", icon: HeartPulse },
  {
    label: "Money and tipping",
    href: "/travel-guide/money-tipping-and-connectivity",
    icon: Wallet,
  },
  { label: "Common questions", href: "/faq", icon: MessagesSquare },
  { label: "Speak to a designer", href: "/contact", icon: Phone },
];

export default function HomePage() {
  const countries = destinations.filter((d) => d.kind !== "place");

  return (
    <main>
      <ImageHero
        full
        image="/images/nyungwe-canopy-walk.jpeg"
        alt="The canopy walkway above Nyungwe Forest, with misty hills beyond"
        title="Beyond travel, into luxury"
        text="Private journeys through East Africa, designed around you"
      />

      <div className="flex flex-col gap-24 py-24 md:gap-28 md:py-32">
        <Split
          title="It begins with listening"
          image="/images/gorilla-mother-and-infant.jpeg"
          alt="A mountain gorilla mother holding her infant"
        >
          <p>
            Before a route or a lodge, there is a conversation. What you love, who is coming with
            you, how early you like to wake. From that, one designer sketches a journey that could
            belong to nobody else.
          </p>
          <p>
            Then the forest does the rest. An hour with a gorilla family passes slowly, and stays
            with you for a long time.
          </p>
          <ButtonLink href="/about" variant="outline">
            How we work
          </ButtonLink>
        </Split>

        <Split
          reverse
          title="Rooms worth returning to"
          image="/images/rwanda-forest-lodge.jpeg"
          alt="Thatched forest lodge among the hills of Rwanda at dusk"
        >
          <p>
            We choose lodges and camps we know and trust: close to the trailhead, genuinely hosted,
            and quiet enough to hear the forest at night.
          </p>
          <p>
            Your designer suggests the right one for your dates, then arranges the small things
            before you think to ask.
          </p>
          <ButtonLink href="/stays" variant="outline">
            Where you will stay
          </ButtonLink>
        </Split>

        <Gallery title="Step into East Africa" images={gallery} />

        <section>
          <Container className="flex flex-col gap-10">
            <h2 className="text-4xl">What to see and do</h2>
            <div className="reveal-stagger grid grid-cols-2 gap-x-5 gap-y-9 md:gap-x-7 lg:grid-cols-4">
              {experiences.slice(0, 8).map((e) => (
                <ExperienceCard key={e.slug} experience={e} brief />
              ))}
            </div>
            <ButtonLink href="/experiences" variant="outline" className="self-start">
              All experiences
            </ButtonLink>
          </Container>
        </section>

        <section>
          <Container className="flex flex-col gap-8">
            <h2 className="text-4xl">Planning your trip</h2>
            <InfoRows items={planning} />
          </Container>
        </section>

        <Split
          title="Leaving it as we found it"
          image="/images/colobus-monkeys.jpeg"
          alt="Two colobus monkeys perched on a branch in Nyungwe"
        >
          <p>
            The places we love are fragile. We favour lodges and guides that employ locally and
            invest in the parks and communities around them, so your visit gives something back.
          </p>
          <ButtonLink href="/travel-guide/responsible-travel" variant="outline">
            <Leaf aria-hidden className="mr-2 size-4" />
            Travelling responsibly
          </ButtonLink>
        </Split>
      </div>

      <QuoteBand quotes={testimonials} />

      <div className="flex flex-col gap-24 py-24 md:gap-28 md:py-32">
        <section>
          <Container className="flex flex-col gap-10">
            <h2 className="text-4xl">Where we travel</h2>
            <div className="reveal-stagger grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {countries.map((d) => (
                <DestinationCard key={d.slug} destination={d} />
              ))}
            </div>
          </Container>
        </section>

        <section>
          <Container className="flex flex-col gap-10">
            <h2 className="text-4xl">Journeys to begin from</h2>
            <div className="reveal-stagger grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {journeys.slice(0, 4).map((j) => (
                <JourneyCard key={j.slug} journey={j} />
              ))}
            </div>
            <ButtonLink href="/journeys" variant="outline" className="self-start">
              All journeys
            </ButtonLink>
          </Container>
        </section>

        <section>
          <Container className="flex flex-col gap-10">
            <h2 className="text-4xl">From the journal</h2>
            <div className="reveal-stagger grid gap-x-7 gap-y-12 md:grid-cols-3">
              {posts.slice(0, 3).map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </Container>
        </section>
      </div>

      <CtaBand />
    </main>
  );
}
