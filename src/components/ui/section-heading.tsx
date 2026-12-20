import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  light,
  className,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("reveal flex max-w-3xl flex-col gap-4", className)}>
      <p className={cn("eyebrow", light && "text-gold-light")}>{eyebrow}</p>
      <h2 className="text-3xl md:text-[2.5rem]">{title}</h2>
      {text ? (
        <p className={cn("text-lg", light ? "text-white/80" : "text-slate")}>{text}</p>
      ) : null}
    </div>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Five stars"
      className={cn("text-gold tracking-[0.3em]", className)}
    >
      ★★★★★
    </span>
  );
}
