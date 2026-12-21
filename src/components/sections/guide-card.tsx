import Link from "next/link";
import type { Guide } from "@/content/guide";

export function GuideCard({ guide: g }: { guide: Guide }) {
  return (
    <article className="group border-saddle bg-sand hover:shadow-lift relative flex flex-col gap-3 border-t-2 p-7 transition-shadow">
      <p className="eyebrow">{g.readMinutes} min read</p>
      <h3 className="text-xl">
        <Link href={`/travel-guide/${g.slug}`} className="after:absolute after:inset-0">
          {g.title}
        </Link>
      </h3>
      <p className="text-slate">{g.excerpt}</p>
    </article>
  );
}
