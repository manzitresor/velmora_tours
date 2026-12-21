import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqList } from "@/components/sections/faq-list";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { faqGroups } from "@/content/faq";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about planning, gorilla trekking, visas, health, booking and support for a Velmora journey.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqGroups.flatMap((g) =>
            g.items.map((i) => ({
              "@type": "Question",
              name: i.q,
              acceptedAnswer: { "@type": "Answer", text: i.a },
            })),
          ),
        }}
      />
      <section className="py-20 md:py-24">
        <Container className="flex max-w-4xl flex-col gap-14">
          <SectionHeading
            eyebrow="FAQ"
            title="Your questions, answered"
            text="Can't find what you need? Send us a message and a designer will reply within 24 hours."
          />
          {faqGroups.map((g) => (
            <div key={g.title} className="flex flex-col gap-5">
              <h2 className="text-2xl">{g.title}</h2>
              <FaqList items={g.items} />
            </div>
          ))}
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
