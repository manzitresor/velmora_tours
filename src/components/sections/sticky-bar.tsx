import { ButtonLink } from "@/components/ui/button";

/**
 * Bar that stays at the foot of the screen on detail pages.
 * Place it last inside the wrapper that follows the hero, so it only appears after the hero.
 */
export function StickyBar({
  title,
  place,
  links,
  cta,
}: {
  title: string;
  place: string;
  links: { label: string; href: string }[];
  cta: string;
}) {
  return (
    <div className="border-line sticky bottom-0 z-40 border-t bg-white">
      <div className="flex min-h-20 items-center justify-between gap-6 px-6 md:px-12 lg:px-20">
        <div className="min-w-0">
          <p className="font-display truncate text-lg leading-tight">{title}</p>
          <p className="text-slate truncate text-sm">{place}</p>
        </div>
        <div className="flex shrink-0 items-center gap-8">
          <nav aria-label="On this page" className="hidden gap-7 text-[15px] lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="underline-offset-8 hover:underline">
                {l.label}
              </a>
            ))}
          </nav>
          <ButtonLink href="/contact" className="px-5 md:px-7">
            {cta}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
