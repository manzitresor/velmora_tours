import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

type Action = { label: string; href: string };
type Fact = { label: string; value: string };

type ImageHeroProps = {
  image?: string;
  alt?: string;
  tone?: string;
  eyebrow?: string;
  title: string;
  text?: string;
  /** Breadcrumbs or any small element shown above the eyebrow. */
  top?: ReactNode;
  primary?: Action;
  secondary?: Action;
  /** Up to four short facts, shown in a glass card that overlaps the hero's lower edge. */
  facts?: Fact[];
  /** Taller hero for top-level pages. */
  tall?: boolean;
  className?: string;
};

/**
 * Full-width photo hero with the heading, text and buttons set over the image.
 * An optional glass card of facts overlaps the lower edge for a layered, editorial look.
 * Static markup only: no client JavaScript.
 */
export function ImageHero({
  image,
  alt,
  tone,
  eyebrow,
  title,
  text,
  top,
  primary,
  secondary,
  facts,
  tall,
  className,
}: ImageHeroProps) {
  return (
    <div className={cn("relative", className)}>
      <section
        className={cn(
          "bg-abyss relative mx-3 flex items-end overflow-hidden rounded-3xl text-white md:mx-4",
          tall ? "min-h-[34rem] md:min-h-[42rem]" : "min-h-[30rem] md:min-h-[36rem]",
        )}
      >
        <Photo
          src={image}
          alt={alt}
          tone={tone}
          label="Photo"
          priority
          className="absolute inset-0 rounded-none"
        />
        {/* Soft vignette: darker at the bottom for text, a little at the top for the nav. */}
        <div
          aria-hidden
          className="from-abyss/90 via-abyss/30 to-abyss/45 absolute inset-0 bg-linear-to-t"
        />
        {/* Fine inner frame, a quiet luxury detail. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-white/25 md:inset-5"
        />
        <Container
          className={cn(
            "relative pt-36 md:pt-44",
            facts?.length ? "pb-24 md:pb-28" : "pb-14 md:pb-16",
          )}
        >
          <div className="enter flex max-w-3xl flex-col gap-5">
            {top}
            {eyebrow ? (
              <p className="eyebrow text-gold-light flex items-center gap-4">
                <span aria-hidden className="bg-gold-light h-px w-10" />
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-4xl text-balance md:text-6xl">{title}</h1>
            {text ? <p className="max-w-2xl text-lg text-white/85">{text}</p> : null}
            {primary || secondary ? (
              <div className="mt-2 flex flex-wrap gap-3">
                {primary ? (
                  <ButtonLink href={primary.href} variant="gold">
                    {primary.label}
                  </ButtonLink>
                ) : null}
                {secondary ? (
                  <ButtonLink href={secondary.href} variant="outline-light">
                    {secondary.label}
                  </ButtonLink>
                ) : null}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {facts?.length ? (
        <Container className="relative z-10 -mt-14 md:-mt-16">
          <dl className="bg-ivory/95 shadow-lift border-line mx-auto grid max-w-5xl gap-px overflow-hidden rounded-3xl border backdrop-blur-md sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col">
            {facts.slice(0, 4).map((f) => (
              <div key={f.label} className="bg-ivory flex flex-col gap-1 px-6 py-5">
                <dt className="eyebrow">{f.label}</dt>
                <dd className="text-abyss text-[15px] leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      ) : null}
    </div>
  );
}
