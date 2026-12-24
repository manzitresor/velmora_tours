import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/site";

export type Crumb = { label: string; href?: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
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
                <Link href={c.href} className="text-saddle underline underline-offset-4">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-slate">
                  {c.label}
                </span>
              )}
              {i < items.length - 1 ? (
                <span aria-hidden className="text-slate/60">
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
