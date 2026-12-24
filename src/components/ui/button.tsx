import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex min-h-12 items-center justify-center rounded-sm px-7 text-[15px] font-medium transition-colors disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-gold text-abyss hover:bg-gold-deep",
        outline: "border border-gold text-saddle hover:bg-gold hover:text-abyss",
      },
    },
    defaultVariants: { variant: "gold" },
  },
);

type Props = VariantProps<typeof buttonStyles>;

export function Button({ variant, className, ...props }: ComponentProps<"button"> & Props) {
  return <button className={cn(buttonStyles({ variant }), className)} {...props} />;
}

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & Props) {
  return <Link className={cn(buttonStyles({ variant }), className)} {...props} />;
}
