import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

/** Two columns of icon links divided by hairlines. */
export function InfoRows({
  items,
}: {
  items: { label: string; href: string; icon: LucideIcon }[];
}) {
  return (
    <ul className="grid gap-x-20 md:grid-cols-2">
      {items.map(({ label, href, icon: Icon }) => (
        <li key={href} className="border-line border-b">
          <Link
            href={href}
            className="group hover:text-saddle flex items-center gap-5 py-6 font-semibold transition-colors"
          >
            <Icon aria-hidden className="text-saddle size-6" strokeWidth={1.4} />
            {label}
            <ChevronRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
