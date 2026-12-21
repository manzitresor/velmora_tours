import type { GuideBlock } from "@/content/guide";

export function ArticleBody({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <div className="text-slate flex flex-col gap-6 text-lg">
      {blocks.map((b, i) => {
        if ("h" in b)
          return (
            <h2 key={i} className="text-abyss mt-6 text-2xl">
              {b.h}
            </h2>
          );
        if ("list" in b)
          return (
            <ul key={i} className="marker:text-gold flex list-disc flex-col gap-3 pl-6">
              {b.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        return <p key={i}>{b.p}</p>;
      })}
    </div>
  );
}
