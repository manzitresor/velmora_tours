import Link from "next/link";
import { ArrowDot } from "@/components/ui/pill-link";
import { Photo } from "@/components/ui/photo";
import type { Journey } from "@/content/journeys";

export function JourneyCard({ journey }: { journey: Journey }) {
  return (
    <article className="group relative flex flex-col gap-4">
      <Photo
        src={journey.image}
        alt={journey.alt}
        tone={journey.tone}
        label="Photo"
        sizes="(min-width:1024px) 30vw, 100vw"
        className="aspect-4/5 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
      />
      <p className="eyebrow">
        {journey.destination} · {journey.days} days
      </p>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl md:text-[1.75rem]">
          <Link href={`/journeys/${journey.slug}`} className="after:absolute after:inset-0">
            {journey.title}
          </Link>
        </h3>
        <ArrowDot />
      </div>
      <p className="text-slate">{journey.summary}</p>
      <p className="border-line text-slate mt-auto border-t pt-4 text-sm">
        From <strong className="font-display text-abyss text-xl font-medium">[YOUR PRICE]</strong>
      </p>
    </article>
  );
}
