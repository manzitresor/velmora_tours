import type { ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

/** Text on stone beside a photo that runs to the edge of the screen. */
export function Split({
  image,
  alt,
  tone,
  title,
  reverse,
  children,
}: {
  image?: string;
  alt?: string;
  tone?: string;
  title?: string;
  /** Put the photo on the left. */
  reverse?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="grid items-center gap-10 md:grid-cols-12 md:gap-0">
      <div
        className={cn(
          "reveal px-6 md:col-span-7 md:px-12 lg:px-20",
          reverse && "md:order-last md:col-start-6",
        )}
      >
        <div className="text-slate flex max-w-xl flex-col items-start gap-6 text-lg">
          {title ? <h2 className="text-abyss text-4xl md:text-[2.5rem]">{title}</h2> : null}
          {children}
        </div>
      </div>
      <Photo
        src={image}
        alt={alt}
        tone={tone}
        label="Photo"
        sizes="(min-width:768px) 42vw, 100vw"
        className={cn(
          "aspect-4/3 md:col-span-5 md:aspect-auto md:h-[40rem]",
          reverse && "md:row-start-1",
        )}
      />
    </section>
  );
}
