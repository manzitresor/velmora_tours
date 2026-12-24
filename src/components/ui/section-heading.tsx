import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  text,
  as: Tag = "h2",
  className,
}: {
  title: string;
  text?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("reveal flex max-w-3xl flex-col gap-5", className)}>
      <Tag className={Tag === "h1" ? "text-5xl md:text-6xl" : "text-4xl md:text-[2.5rem]"}>
        {title}
      </Tag>
      {text ? <p className="text-slate text-lg">{text}</p> : null}
    </div>
  );
}
