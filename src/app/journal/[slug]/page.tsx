import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { PostCard } from "@/components/sections/post-card";
import { CtaBand } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { formatDate, getPost, posts } from "@/content/posts";
import { absoluteUrl, site } from "@/lib/site";

// Every slug is known at build time, so these routes are fully prerendered.
export const instant = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.date,
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`),
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
      <article className="py-16 md:py-20">
        <Container className="flex max-w-4xl flex-col gap-10">
          <header className="flex flex-col gap-5">
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link href="/journal" className="text-saddle underline underline-offset-4">
                The Journal
              </Link>
            </nav>
            <h1 className="text-4xl md:text-5xl">{post.title}</h1>
            <p className="text-saddle text-sm">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.category} ·{" "}
              {post.readMinutes} min read
            </p>
          </header>
          <Photo
            src={post.image}
            alt={post.alt}
            tone={post.tone}
            label="Photo"
            priority
            className="aspect-16/9"
          />
          <div className="text-slate flex flex-col gap-6 text-lg">
            {post.body.map((b, i) =>
              "h" in b ? (
                <h2 key={i} className="text-abyss mt-6 text-2xl">
                  {b.h}
                </h2>
              ) : (
                <p key={i}>{b.p}</p>
              ),
            )}
          </div>
        </Container>
      </article>
      <section className="bg-sand py-20">
        <Container className="flex flex-col gap-10">
          <h2 className="text-3xl">Keep reading</h2>
          <div className="reveal-stagger grid gap-8 md:grid-cols-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
