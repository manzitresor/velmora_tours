import type { Metadata } from "next";
import { ImageHero } from "@/components/ui/image-hero";
import { Container } from "@/components/ui/container";
import { PostCard } from "@/components/sections/post-card";
import { CtaBand } from "@/components/sections/cta";
import { posts } from "@/content/posts";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Notes from the road: guides to gorilla trekking, when to visit Rwanda and how to plan an East Africa journey.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <main>
      <ImageHero
        tall
        image="/images/gorillas-in-the-undergrowth.jpeg"
        alt="Mountain gorillas resting in the undergrowth"
        eyebrow="The Journal"
        title="Notes from the road"
        text="Practical guides and stories to help you plan, and to make you want to go."
        primary={{ label: "Plan your journey", href: "/contact" }}
        secondary={{ label: "Travel guide", href: "/travel-guide" }}
      />

      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <div className="reveal-stagger grid gap-x-8 gap-y-14 md:grid-cols-2">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </main>
  );
}
