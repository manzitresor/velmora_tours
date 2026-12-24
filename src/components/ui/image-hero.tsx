import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

/**
 * Full-bleed photo with a centred title and a quiet caption at its foot.
 * It slides under the header, which stays transparent while `data-hero` is on the page.
 */
export function ImageHero({
  image,
  alt,
  tone,
  title,
  text,
  full,
}: {
  image?: string;
  alt?: string;
  tone?: string;
  title: string;
  text?: string;
  /** Fill the whole screen. Used on the home and detail pages. */
  full?: boolean;
}) {
  return (
    <section
      data-hero
      className={cn(
        "bg-abyss relative -mt-20 flex min-h-[34rem] flex-col items-center justify-center overflow-hidden px-6 text-center text-white",
        full ? "h-svh" : "h-[78svh]",
      )}
    >
      <Photo src={image} alt={alt} tone={tone} priority className="absolute inset-0" />
      <div aria-hidden className="absolute inset-0 bg-black/25" />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-black/60"
      />
      <h1 className="relative max-w-6xl text-[clamp(2.75rem,7vw,6.25rem)] leading-none font-normal text-balance">
        {title}
      </h1>
      {text ? (
        <p className="font-display absolute inset-x-6 bottom-10 mx-auto max-w-2xl text-lg text-balance">
          {text}
        </p>
      ) : null}
    </section>
  );
}
