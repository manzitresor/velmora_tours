import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="mx-auto flex flex-1 flex-col items-start justify-center gap-6 px-6 py-24 md:px-20">
      <p className="eyebrow">404</p>
      <h1 className="text-4xl">This road leads nowhere</h1>
      <ButtonLink href="/">Back home</ButtonLink>
    </main>
  );
}
