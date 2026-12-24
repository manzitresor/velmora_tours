import type { Metadata } from "next";
import { ImageHero } from "@/components/ui/image-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DestinationCard } from "@/components/sections/destination-card";
import { CtaBand } from "@/components/sections/cta";
import { destinations } from "@/content/destinations";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Luxury journeys across Rwanda, Uganda, Tanzania and Kenya, from gorilla treks in Volcanoes National Park to the Masai Mara.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  const countries = destinations.filter((d) => d.kind !== "place");
  const places = destinations.filter((d) => d.kind === "place");

  return (
    <main>
      <ImageHero
        image="/images/hero-gorilla-silverback.jpg"
        alt="A silverback gorilla resting among bamboo"
        title="East Africa, beautifully"
        text="Four countries, each with its own rhythm. Combine them, or choose one and go deep."
      />

      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <div className="reveal-stagger grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-20 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            title="The places within"
            text="The forests, savannahs and shores where your days will unfold."
          />
          <div className="reveal-stagger grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {places.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
