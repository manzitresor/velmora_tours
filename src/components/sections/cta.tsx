import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="bg-sand py-24 md:py-32">
      <Container className="reveal flex flex-col items-center gap-6 text-center">
        <h2 className="text-4xl md:text-5xl">Tell us where your heart is set</h2>
        <p className="text-slate max-w-xl text-lg">
          A travel designer replies within 24 hours with a first sketch of your journey.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact">Plan your trip</ButtonLink>
          <ButtonLink href={site.phoneHref} variant="outline">
            {site.phone}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
