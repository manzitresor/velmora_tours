import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { CopyrightYear } from "./copyright-year";
import { Logo } from "./logo";
import { site } from "@/lib/site";
import { destinations } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { Container } from "@/components/ui/container";

const colTitle = "mb-5 text-xs font-medium tracking-[0.24em] text-gold-light uppercase";
const link = "py-1 transition-colors hover:text-white";

const columns = [
  {
    title: "Destinations",
    links: destinations
      .filter((d) => d.kind !== "place")
      .map((d) => ({ label: d.name, href: `/destinations/${d.slug}` })),
  },
  {
    title: "Experiences",
    links: experiences.slice(0, 5).map((e) => ({ label: e.name, href: `/experiences/${e.slug}` })),
  },
  {
    title: "Plan your trip",
    links: [
      { label: "Journeys", href: "/journeys" },
      { label: "Stays", href: "/stays" },
      { label: "Travel guide", href: "/travel-guide" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Velmora",
    links: [
      { label: "About", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-abyss mx-3 mt-12 mb-3 overflow-hidden rounded-3xl text-white/75 md:mx-4 md:mb-4">
      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand and contact */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Logo light />
            <p className="font-display text-gold-light text-sm tracking-wider uppercase">
              {site.slogan}
            </p>
            <p className="max-w-sm text-sm leading-relaxed">{site.description}</p>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-white/10">
                  <Phone aria-hidden className="size-4" />
                </span>
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-white/10">
                  <Mail aria-hidden className="size-4" />
                </span>
                <span>{site.email}</span>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 text-sm sm:grid-cols-4 lg:col-span-8 lg:pl-8">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title} className="flex flex-col">
                <h2 className={colTitle}>{c.title}</h2>
                {c.links.map((l) => (
                  <Link key={l.href} href={l.href} className={link}>
                    {l.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </nav>
          <a
            href="#top"
            className="hover:text-abyss flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 transition-colors hover:bg-white"
          >
            Back to top <ArrowUp aria-hidden className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
