import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Small round arrow badge used on cards and pill links. */
export function ArrowDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "bg-mint text-abyss grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45",
        className,
      )}
    >
      <ArrowUpRight className="size-4.5 transition-transform duration-300 group-hover:-rotate-45" />
    </span>
  );
}

/** Outlined pill with a round arrow, for "see all" links. */
export function PillLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group border-line hover:border-saddle text-abyss inline-flex items-center gap-4 rounded-full border bg-white/60 py-1.5 pr-1.5 pl-6 text-[15px] transition-colors",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowDot />
    </Link>
  );
}
