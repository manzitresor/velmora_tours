import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { GuideCard } from "@/components/sections/guide-card";
import { CtaBand } from "@/components/sections/cta";
import { guides } from "@/content/guide";

export const metadata: Metadata = {
  title: "Travel guide",
  description:
    "Practical advice for East Africa: when to go, visas, health, packing, money and travelling responsibly.",
  alternates: { canonical: "/travel-guide" },
};

export default function TravelGuidePage() {
  return (
    <main>
      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Travel guide"
            title="Before you go"
            text="Calm, practical answers to the questions every traveller asks. Your designer covers the specifics for your journey."
          />
          <div className="reveal-stagger grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
