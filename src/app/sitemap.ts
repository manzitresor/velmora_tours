import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { destinations } from "@/content/destinations";
import { posts } from "@/content/posts";
import { journeys } from "@/content/journeys";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/destinations"), changeFrequency: "monthly", priority: 0.8 },
    ...destinations.map((d) => ({
      url: absoluteUrl(`/destinations/${d.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/journeys"), changeFrequency: "monthly", priority: 0.8 },
    ...journeys.map((j) => ({
      url: absoluteUrl(`/journeys/${j.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/journal"), changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({
      url: absoluteUrl(`/journal/${p.slug}`),
      lastModified: p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];
}
