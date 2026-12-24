import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { Experience } from "@/content/experiences";

export function ExperienceCard({
  experience: e,
  brief,
}: {
  experience: Experience;
  /** Name only, for dense grids. */
  brief?: boolean;
}) {
  return (
    <article className="group relative flex flex-col gap-2">
      <Photo
        src={e.image}
        alt={e.alt}
        tone={e.tone}
        label="Photo"
        sizes="(min-width:1024px) 23vw, 45vw"
        className="zoom mb-2 aspect-4/3"
      />
      <h3 className="font-sans text-base leading-snug font-semibold">
        <Link href={`/experiences/${e.slug}`} className="after:absolute after:inset-0">
          {e.name}
        </Link>
      </h3>
      {brief ? null : <p className="text-slate">{e.tagline}</p>}
    </article>
  );
}
