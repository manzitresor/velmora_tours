import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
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
      <section className="py-20 md:py-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="The Journal"
            title="Notes from the road"
            text="Practical guides and stories to help you plan, and to make you want to go."
          />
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
