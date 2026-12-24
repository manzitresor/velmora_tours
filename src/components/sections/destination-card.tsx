import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { Destination } from "@/content/destinations";

export function DestinationCard({ destination: d }: { destination: Destination }) {
  return (
    <article className="group relative flex flex-col gap-2">
      <Photo
        src={d.image}
        alt={d.alt}
        tone={d.tone}
        label="Photo"
        sizes="(min-width:1024px) 23vw, (min-width:640px) 45vw, 100vw"
        className="zoom mb-2 aspect-3/4"
      />
      <p className="text-slate text-[15px]">{d.tagline}</p>
      <h3 className="text-2xl font-normal">
        <Link href={`/destinations/${d.slug}`} className="after:absolute after:inset-0">
          {d.name}
        </Link>
      </h3>
    </article>
  );
}
