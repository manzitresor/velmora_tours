"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/ui/button";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 p-3 md:p-4">
      <div className="bg-abyss shadow-lift rounded-2xl text-white">
        <div className="max-w-site mx-auto flex min-h-18 items-center justify-between gap-6 px-5 md:px-8">
          <Logo light />
          <nav
            aria-label="Primary"
            className="hidden flex-1 items-center justify-center gap-8 text-[15px] xl:flex"
          >
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className="hover:text-gold-light aria-[current=page]:decoration-gold-light py-2 text-white transition-colors aria-[current=page]:underline aria-[current=page]:underline-offset-8"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className={cn(
              buttonStyles({ variant: "gold" }),
              "hidden min-h-11 px-6 text-[13px] xl:inline-flex",
            )}
          >
            Plan your trip
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="flex flex-col gap-1 px-6 pb-6 xl:hidden"
          >
            {[...site.nav, { label: "Plan your trip", href: "/contact" }].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display border-b border-white/10 py-4 text-lg tracking-wide text-white uppercase"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
