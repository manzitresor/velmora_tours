import Link from "next/link";
import { ArrowDot } from "@/components/ui/pill-link";
import { Photo } from "@/components/ui/photo";
import type { Experience } from "@/content/experiences";

export function ExperienceCard({ experience: e }: { experience: Experience }) {
  return (
    <article className="group relative flex flex-col gap-4">
      <Photo
        src={e.image}
        alt={e.alt}
        tone={e.tone}
        label="Photo"
        sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
        className="aspect-4/3 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
      />
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl md:text-2xl">
          <Link href={`/experiences/${e.slug}`} className="after:absolute after:inset-0">
            {e.name}
          </Link>
        </h3>
        <ArrowDot />
      </div>
      <p className="text-slate">{e.tagline}</p>
    </article>
  );
}
