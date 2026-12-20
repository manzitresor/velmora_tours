import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex min-h-13 items-center justify-center px-8 text-[13px] font-medium uppercase tracking-[0.2em] transition-colors disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-abyss text-ivory hover:bg-teal",
        brown: "bg-saddle text-white hover:bg-abyss",
        gold: "bg-gold-light text-abyss hover:bg-ivory",
        outline: "border border-abyss text-abyss hover:bg-abyss hover:text-ivory",
        "outline-light": "border border-gold-light text-white hover:bg-gold-light hover:text-abyss",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Props = VariantProps<typeof buttonStyles>;

export function Button({ variant, className, ...props }: ComponentProps<"button"> & Props) {
  return <button className={cn(buttonStyles({ variant }), className)} {...props} />;
}

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & Props) {
  return <Link className={cn(buttonStyles({ variant }), className)} {...props} />;
}
