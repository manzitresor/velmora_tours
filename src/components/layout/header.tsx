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
  // The home page has a full-bleed hero, so the header floats over it.
  const overlay = pathname === "/";
  const light = overlay || open;

  return (
    <header
      className={cn(
        "z-50 w-full",
        overlay
          ? "header-fade fixed inset-x-0 top-0"
          : "border-line bg-ivory sticky top-0 border-b",
        open && "bg-abyss",
      )}
    >
      <div className="max-w-site mx-auto flex min-h-22 items-center justify-between gap-6 px-6 md:px-12 lg:px-20">
        <Logo light={light} />
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm xl:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className={cn(
                "hover:text-gold-light aria-[current=page]:decoration-gold py-2 transition-colors aria-[current=page]:underline aria-[current=page]:underline-offset-8",
                light ? "text-white" : "text-abyss hover:text-saddle",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className={cn(
            buttonStyles({ variant: "gold" }),
            "hidden min-h-11 px-6 text-xs tracking-[0.18em] xl:inline-flex",
          )}
        >
          Send inquiry
        </Link>
        <button
          type="button"
          className={cn(
            "grid size-11 place-items-center xl:hidden",
            light ? "text-white" : "text-abyss",
          )}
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
          className="bg-abyss flex flex-col gap-1 px-6 pb-8 xl:hidden"
        >
          {[...site.nav, { label: "Send inquiry", href: "/contact" }].map((item) => (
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
    </header>
  );
}
