import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. */
export function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: absoluteUrl(c.href) } : {}),
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((c, i) => (
            <li key={c.label} className="flex items-center gap-2">
              {c.href ? (
                <Link
                  href={c.href}
                  className={cn(
                    "underline underline-offset-4",
                    light ? "text-gold-light" : "text-saddle",
                  )}
                >
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className={light ? "text-white/80" : "text-slate"}>
                  {c.label}
                </span>
              )}
              {i < items.length - 1 ? (
                <span aria-hidden className={light ? "text-white/50" : "text-slate/60"}>
                  /
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
