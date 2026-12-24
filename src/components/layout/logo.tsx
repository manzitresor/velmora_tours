import Link from "next/link";
import { cn } from "@/lib/utils";

/** Inherits its colour from the parent, so it works over photos and on stone. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Velmora Luxury Travel — home"
      className={cn("flex items-center gap-3", className)}
    >
      <svg width="34" height="34" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" />
        <path d="M15 15 L24 34 L33 15" fill="none" stroke="currentColor" strokeWidth="1.75" />
      </svg>
      <span className="font-display text-lg tracking-[0.28em]">VELMORA</span>
    </Link>
  );
}
