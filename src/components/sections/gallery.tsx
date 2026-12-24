"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";

const arrow =
  "absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-abyss shadow-lift transition-opacity disabled:pointer-events-none disabled:opacity-0";

/** Swipeable photo row. Scrolling is native; the arrows only move the scroller. */
export function Gallery({
  title,
  images,
}: {
  title: string;
  images: { src: string; alt: string }[];
}) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const offset = (el: HTMLElement, i: number) => {
    const slide = el.children[i] as HTMLElement;
    return slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2;
  };
  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: offset(el, i) });
  };
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const distance = images.map((_, i) => Math.abs(offset(el, i) - el.scrollLeft));
    setIndex(distance.indexOf(Math.min(...distance)));
  };

  return (
    <section aria-label={title} className="flex flex-col gap-10">
      <h2 className="px-6 text-center text-4xl font-normal">{title}</h2>
      <div className="relative">
        <ul
          ref={track}
          onScroll={onScroll}
          tabIndex={0}
          aria-label={`${title}, photos`}
          className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-[8vw] motion-safe:scroll-smooth md:gap-16 md:px-[15vw]"
        >
          {images.map((m) => (
            <li key={m.src} className="w-[84vw] shrink-0 snap-center md:w-[70vw]">
              <Photo
                src={m.src}
                alt={m.alt}
                sizes="(min-width:768px) 70vw, 84vw"
                className="aspect-4/3 md:aspect-auto md:h-[min(74svh,42rem)]"
              />
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label="Previous photo"
          className={`${arrow} left-3 md:left-8`}
          disabled={index === 0}
          onClick={() => go(index - 1)}
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          className={`${arrow} right-3 md:right-8`}
          disabled={index === images.length - 1}
          onClick={() => go(index + 1)}
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      </div>
      <p className="font-display text-slate -mt-4 px-[8vw] text-sm md:px-[15vw]">
        {index + 1}/{images.length}
      </p>
    </section>
  );
}
