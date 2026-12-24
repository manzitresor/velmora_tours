import type { Metadata } from "next";
import { ImageHero } from "@/components/ui/image-hero";
import { Container } from "@/components/ui/container";
import { JourneyCard } from "@/components/sections/journey-card";
import { CtaBand } from "@/components/sections/cta";
import { journeys } from "@/content/journeys";

export const metadata: Metadata = {
  title: "Signature journeys",
  description:
    "Handpicked luxury journeys through Rwanda and East Africa, each tailored to you by a personal travel designer.",
  alternates: { canonical: "/journeys" },
};

export default function JourneysPage() {
  return (
    <main>
      <ImageHero
        image="/images/akagera-elephant.jpeg"
        alt="An elephant walking across the savannah"
        title="Starting points, never packages"
        text="Choose a journey to begin with. Your designer will reshape the route, the pace and the places you stay."
      />

      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <div className="reveal-stagger grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {journeys.map((j) => (
              <JourneyCard key={j.slug} journey={j} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
