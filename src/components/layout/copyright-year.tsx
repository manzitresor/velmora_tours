import { cacheLife } from "next/cache";

/** Cached so the current year is computed at build/revalidate time, not per request. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
