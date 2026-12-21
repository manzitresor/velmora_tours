import Image from "next/image";
import { cn } from "@/lib/utils";

type PhotoProps = {
  /** Path under /public, e.g. "/images/hero.jpg". Omit to show a tinted placeholder. */
  src?: string;
  alt?: string;
  tone?: string;
  label?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/** Image slot: renders next/image when `src` is given, otherwise an on-brand placeholder. */
export function Photo({
  src,
  alt = "",
  tone = "bg-teal",
  label,
  priority,
  sizes = "100vw",
  className,
}: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl", tone, className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <>
          <div aria-hidden className="to-abyss/40 absolute inset-0 bg-linear-to-br from-white/10" />
          {label ? (
            <span
              aria-hidden
              className="absolute bottom-3 left-4 text-xs tracking-wider text-white/70"
            >
              {label}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}
