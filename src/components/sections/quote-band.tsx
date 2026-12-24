"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Quote = { name: string; context: string; quote: string };

/** Full-width ochre band showing one guest quote at a time. */
export function QuoteBand({ quotes }: { quotes: Quote[] }) {
  const [active, setActive] = useState(0);

  return (
    <section aria-label="Guest voices" className="bg-gold text-abyss">
      <div className="max-w-site mx-auto flex min-h-[34rem] flex-col items-center justify-center gap-10 px-6 py-20 md:flex-row md:px-12 lg:px-20">
        {/* All quotes share one grid cell, so the band never changes height. */}
        <div aria-live="polite" className="grid flex-1 text-center md:pl-16">
          {quotes.map((q, i) => (
            <figure
              key={i}
              className={cn(
                "col-start-1 row-start-1 mx-auto flex max-w-3xl flex-col justify-center gap-8 transition-opacity duration-500",
                i !== active && "invisible opacity-0",
              )}
            >
              <blockquote className="font-display text-3xl leading-snug font-light text-balance md:text-[2.5rem]">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption>
                {q.name}, {q.context}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="flex gap-3 md:flex-col">
          {quotes.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show quote ${i + 1} of ${quotes.length}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className="border-abyss/30 aria-pressed:border-abyss grid size-11 cursor-pointer place-items-center rounded-full border transition-colors"
            >
              <span
                className={cn("bg-abyss size-1.5 rounded-full", i !== active && "opacity-40")}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
