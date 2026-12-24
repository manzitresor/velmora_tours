/** Pages are prerendered, so the year is set at build time and updates on each deploy. */
export function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}
