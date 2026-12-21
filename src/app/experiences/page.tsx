import type { Metadata } from "next";
import { ImageHero } from "@/components/ui/image-hero";
import { Container } from "@/components/ui/container";
import { ExperienceCard } from "@/components/sections/experience-card";
import { CtaBand } from "@/components/sections/cta";
import { experiences } from "@/content/experiences";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Gorilla trekking, chimpanzee tracking, Big Five safaris, canopy walks, cultural encounters and lakeside retreats across East Africa.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <main>
      <ImageHero
        tall
        image="/images/elephant-dust-bath.jpeg"
        alt="An elephant dusting itself on the savannah"
        eyebrow="Experiences"
        title="What you will do"
        text="From the quiet hour with a gorilla family to a candlelit dinner on the savannah, these are the moments we build journeys around."
        primary={{ label: "Plan your journey", href: "/contact" }}
        secondary={{ label: "Signature journeys", href: "/journeys" }}
      />

      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <div className="reveal-stagger grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((e) => (
              <ExperienceCard key={e.slug} experience={e} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
