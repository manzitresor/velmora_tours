import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ImageHero } from "@/components/ui/image-hero";
import { InquiryForm } from "@/features/contact/inquiry-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your trip and a Velmora travel designer will reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <ImageHero
        image="/images/rwanda-forest-lodge.jpeg"
        alt="Thatched forest lodge among the hills of Rwanda at dusk"
        eyebrow="Contact"
        title="Plan your journey"
        text="Share a few details and a designer will reply within 24 hours."
        facts={[
          { label: "Reply time", value: "Within 24 hours" },
          { label: "Phone", value: site.phone },
          { label: "Email", value: site.email },
        ]}
      />
      <section className="py-20 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-4">
            <h2 className="text-2xl">Speak to us directly</h2>
            <dl className="text-slate flex flex-col gap-1">
              <dt className="eyebrow">Email</dt>
              <dd>{site.email}</dd>
              <dt className="eyebrow mt-4">Phone</dt>
              <dd>
                <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                  {site.phone}
                </a>
              </dd>
            </dl>
          </div>
          <div className="lg:col-span-8">
            <InquiryForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
