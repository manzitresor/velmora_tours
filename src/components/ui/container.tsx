import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("max-w-site mx-auto w-full px-6 md:px-12 lg:px-20", className)} {...props} />
  );
}
