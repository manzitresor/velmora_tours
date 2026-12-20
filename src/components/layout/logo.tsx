import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Velmora Luxury Travel — home"
      className={cn("flex items-center gap-3", className)}
    >
      <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22.5" fill="none" stroke={light ? "#d9b97c" : "#b8935a"} />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fontFamily="var(--font-cinzel)"
          fontSize="26"
          fill={light ? "#fff" : "#051e23"}
        >
          V
        </text>
      </svg>
      <span
        className={cn("font-display text-xl tracking-[0.3em]", light ? "text-white" : "text-abyss")}
      >
        VELMORA
      </span>
    </Link>
  );
}
