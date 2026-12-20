import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/sections/cta";
import { destinations } from "@/content/destinations";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Luxury journeys across Rwanda, Uganda, Tanzania and Kenya, from gorilla treks to the Masai Mara.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <main>
      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Destinations"
            title="East Africa, beautifully"
            text="Four countries, each with its own rhythm. Combine them, or choose one and go deep."
          />
          <ul className="reveal-stagger grid gap-x-8 gap-y-12 md:grid-cols-2">
            {destinations.map((d) => (
              <li key={d.slug} className="group relative flex flex-col gap-4">
                <Photo
                  src={d.image}
                  alt={d.alt}
                  tone={d.tone}
                  label="Photo"
                  className="aspect-4/3"
                />
                <h2 className="text-3xl">
                  <Link href={`/destinations/${d.slug}`} className="after:absolute after:inset-0">
                    {d.name}
                  </Link>
                </h2>
                <p className="text-slate">{d.tagline}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
