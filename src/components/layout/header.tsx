"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/ui/button";
import { Logo } from "./logo";

const more = [
  { label: "Stays", href: "/stays" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/**
 * Transparent over pages that open with a photo hero, solid once scrolled.
 * The colour switch lives in globals.css (`.site-header`).
 */
export function Header() {
  const [atTop, setAtTop] = useState(true);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const close = () => menu.current?.close();

  return (
    <header className="site-header sticky top-0 z-50" data-top={atTop}>
      <div className="flex h-20 items-center justify-between gap-6 px-6 md:px-8">
        <Logo />
        <div className="flex items-center gap-7">
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            <Link href="/destinations" className="underline-offset-8 hover:underline">
              Destinations
            </Link>
            <Link href="/journeys" className="underline-offset-8 hover:underline">
              Journeys
            </Link>
          </nav>
          <Link
            href="/contact"
            className={cn(
              buttonStyles({ variant: "gold" }),
              "hidden min-h-11 px-5 text-sm sm:flex",
            )}
          >
            Plan your trip
          </Link>
          <button
            type="button"
            aria-haspopup="dialog"
            className="flex min-h-11 cursor-pointer items-center gap-2"
            onClick={() => menu.current?.showModal()}
          >
            Menu <Menu aria-hidden className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="bg-ivory text-abyss m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto"
      >
        <div className="flex h-20 items-center justify-between px-6 md:px-8">
          <span className="font-display text-lg tracking-[0.28em]">VELMORA</span>
          <button
            type="button"
            className="flex min-h-11 cursor-pointer items-center gap-2"
            onClick={close}
          >
            Close <X aria-hidden className="size-6" strokeWidth={1.5} />
          </button>
        </div>
        <div className="max-w-site mx-auto grid gap-12 px-6 py-10 md:grid-cols-12 md:px-12 md:py-16 lg:px-20">
          <nav aria-label="Main menu" className="flex flex-col md:col-span-7">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="font-display hover:text-saddle py-2 text-4xl font-light transition-colors md:text-5xl"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-10 md:col-span-4 md:col-start-9">
            <nav aria-label="More" className="flex flex-col">
              {more.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="border-line hover:text-saddle border-b py-4 font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="text-slate">
              Speak to a designer
              <a
                href={site.phoneHref}
                className="font-display text-abyss hover:text-saddle mt-1 block text-2xl"
              >
                {site.phone}
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
