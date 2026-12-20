import Link from "next/link";
import { CopyrightYear } from "./copyright-year";
import { site } from "@/lib/site";
import { destinations } from "@/content/destinations";
import { Container } from "@/components/ui/container";

const colTitle = "mb-3 text-xs font-medium tracking-[0.24em] text-gold-light uppercase";

export function Footer() {
  return (
    <footer className="bg-abyss text-white/80">
      <Container className="flex flex-col gap-12 py-16">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-sm">
            <p className="font-display text-2xl tracking-[0.3em] text-white">VELMORA</p>
            <p className="font-display text-gold-light mt-4 text-sm tracking-wider uppercase">
              {site.slogan}
            </p>
            <p className="mt-4 text-sm">{site.description}</p>
          </div>
          <div className="flex flex-wrap gap-16 text-sm leading-8">
            <nav aria-label="Destinations" className="flex flex-col">
              <h2 className={colTitle}>Destinations</h2>
              {destinations.map((d) => (
                <Link key={d.slug} href={`/destinations/${d.slug}`} className="hover:text-white">
                  {d.name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Company" className="flex flex-col">
              <h2 className={colTitle}>Velmora</h2>
              <Link href="/journeys" className="hover:text-white">
                Journeys
              </Link>
              <Link href="/journal" className="hover:text-white">
                Journal
              </Link>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </nav>
            <div className="flex flex-col">
              <h2 className={colTitle}>Speak to a designer</h2>
              <span>{site.email}</span>
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </div>
          </div>
        </div>
        <p className="border-gold-light/30 border-t pt-6 text-xs text-white/60">
          © <CopyrightYear /> {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
