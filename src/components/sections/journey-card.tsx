import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { Journey } from "@/content/journeys";

export function JourneyCard({ journey: j }: { journey: Journey }) {
  return (
    <article className="group relative flex flex-col gap-2">
      <Photo
        src={j.image}
        alt={j.alt}
        tone={j.tone}
        label="Photo"
        sizes="(min-width:1024px) 23vw, (min-width:640px) 45vw, 100vw"
        className="zoom mb-2 aspect-3/4"
      />
      <p className="text-slate text-[15px]">
        {j.destination} · {j.days} days
      </p>
      <h3 className="text-2xl font-normal">
        <Link href={`/journeys/${j.slug}`} className="after:absolute after:inset-0">
          {j.title}
        </Link>
      </h3>
      <p className="text-slate">{j.summary}</p>
    </article>
  );
}
