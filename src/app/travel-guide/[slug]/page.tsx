import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { ArticleBody } from "@/components/ui/article-body";
import { GuideCard } from "@/components/sections/guide-card";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { getGuide, guides } from "@/content/guide";
import { absoluteUrl, site } from "@/lib/site";

// Every slug is known at build time, so these routes are fully prerendered.
export const instant = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/travel-guide/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.excerpt,
    alternates: { canonical: `/travel-guide/${g.slug}` },
  };
}

export default async function GuidePage({ params }: PageProps<"/travel-guide/[slug]">) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const more = guides.filter((x) => x.slug !== g.slug).slice(0, 3);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.excerpt,
          mainEntityOfPage: absoluteUrl(`/travel-guide/${g.slug}`),
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
      <article className="py-16 md:py-20">
        <Container className="flex max-w-4xl flex-col gap-10">
          <header className="flex flex-col gap-5">
            <Breadcrumbs
              items={[{ label: "Travel guide", href: "/travel-guide" }, { label: g.title }]}
            />
            <h1 className="text-4xl md:text-5xl">{g.title}</h1>
            <p className="text-saddle text-sm">{g.readMinutes} min read</p>
          </header>
          {g.image ? (
            <Photo src={g.image} alt={g.alt} tone={g.tone} priority className="aspect-16/9" />
          ) : null}
          <ArticleBody blocks={g.body} />
        </Container>
      </article>
      <section className="bg-sand py-20">
        <Container className="flex flex-col gap-10">
          <h2 className="text-3xl">More from the guide</h2>
          <div className="reveal-stagger grid gap-6 md:grid-cols-3">
            {more.map((x) => (
              <GuideCard key={x.slug} guide={x} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
