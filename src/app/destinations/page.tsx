import type { Metadata } from "next";
import Link from "next/link";
import { ImageHero } from "@/components/ui/image-hero";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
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
        tall
        image="/images/hero-gorilla-silverback.jpg"
        alt="A silverback gorilla resting among bamboo"
        eyebrow="Destinations"
        title="East Africa, beautifully"
        text="Four countries, each with its own rhythm. Combine them, or choose one and go deep."
        primary={{ label: "Plan your journey", href: "/contact" }}
        secondary={{ label: "Signature journeys", href: "/journeys" }}
      />

      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <ul className="reveal-stagger grid gap-x-8 gap-y-12 md:grid-cols-2">
            {countries.map((d) => (
              <li key={d.slug} className="group relative flex flex-col gap-4">
                <Photo
                  src={d.image}
                  alt={d.alt}
                  tone={d.tone}
                  label="Photo"
                  sizes="(min-width:768px) 45vw, 100vw"
                  className="aspect-4/3 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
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

      <section className="bg-sand py-20 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Parks, lakes and cities"
            title="The places within"
            text="The forests, savannahs and shores where your days will unfold."
          />
          <ul className="reveal-stagger grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((d) => (
              <li key={d.slug} className="group relative flex flex-col gap-3">
                <Photo
                  src={d.image}
                  alt={d.alt}
                  tone={d.tone}
                  label="Photo"
                  sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                  className="aspect-4/3 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
                />
                <p className="eyebrow">{d.country}</p>
                <h2 className="text-2xl">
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
