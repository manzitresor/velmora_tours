import { env } from "@/env";

export const site = {
  name: "Velmora Luxury Travel",
  shortName: "Velmora",
  slogan: "Beyond Travel, Into Luxury.",
  description:
    "Bespoke luxury journeys to the world's most beautiful places — designed around you and hosted from first call to final transfer.",
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "en_US",
  email: "[YOUR EMAIL]",
  phone: "+250 786 962 330",
  phoneHref: "tel:+250786962330",
  nav: [
    { label: "Destinations", href: "/destinations" },
    { label: "Experiences", href: "/experiences" },
    { label: "Journeys", href: "/journeys" },
    { label: "Travel guide", href: "/travel-guide" },
    { label: "Journal", href: "/journal" },
    { label: "About", href: "/about" },
  ],
} as const;

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
