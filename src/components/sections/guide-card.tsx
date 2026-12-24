import Link from "next/link";
import type { Guide } from "@/content/guide";

export function GuideCard({ guide: g }: { guide: Guide }) {
  return (
    <article className="group border-line relative flex h-full flex-col gap-3 border-t pt-6">
      <h3 className="group-hover:text-saddle text-2xl font-normal transition-colors">
        <Link href={`/travel-guide/${g.slug}`} className="after:absolute after:inset-0">
          {g.title}
        </Link>
      </h3>
      <p className="text-slate">{g.excerpt}</p>
      <p className="text-slate text-sm">{g.readMinutes} min read</p>
    </article>
  );
}
