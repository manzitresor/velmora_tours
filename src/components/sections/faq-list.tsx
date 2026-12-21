import { Plus } from "lucide-react";

/** Accessible accordion using native <details>, so it works without JavaScript. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-line divide-line divide-y border-y">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-normal [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              aria-hidden
              className="text-saddle size-5 shrink-0 transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="text-slate mt-3 max-w-3xl">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
