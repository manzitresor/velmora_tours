import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { destinations } from "@/content/destinations";
import { posts } from "@/content/posts";
import { journeys } from "@/content/journeys";
import { experiences } from "@/content/experiences";
import { guides } from "@/content/guide";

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
    { url: absoluteUrl("/experiences"), changeFrequency: "monthly", priority: 0.8 },
    ...experiences.map((e) => ({
      url: absoluteUrl(`/experiences/${e.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/travel-guide"), changeFrequency: "monthly", priority: 0.7 },
    ...guides.map((g) => ({
      url: absoluteUrl(`/travel-guide/${g.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: absoluteUrl("/stays"), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/faq"), changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];
}
