import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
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
      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Experiences"
            title="What you will do"
            text="From the quiet hour with a gorilla family to a candlelit dinner on the savannah, these are the moments we build journeys around."
          />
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
