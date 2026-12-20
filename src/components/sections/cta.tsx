import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CtaBand() {
  return (
    <section className="py-20 md:py-24">
      <Container className="flex flex-wrap items-center justify-between gap-8">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl md:text-[2.5rem]">Tell us where your heart is set</h2>
          <p className="text-slate mt-4 text-lg">
            A travel designer replies within 24 hours with a first sketch of your journey.
          </p>
        </div>
        <ButtonLink href="/contact" variant="brown">
          Send inquiry
        </ButtonLink>
      </Container>
    </section>
  );
}
