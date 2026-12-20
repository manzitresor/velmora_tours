# Velmora Luxury Travel

*Beyond Travel, Into Luxury.* — Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.

```bash
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
npm run check                # lint + typecheck + tests
npm run build
```

## Structure
- `src/app` — routes, `robots.ts`, `sitemap.ts`, `manifest.ts`, metadata
- `src/components/ui` — design-system primitives (Button…); `layout/` header & footer; `seo/` JSON-LD
- `src/lib` — `site.ts` (brand config), `fonts.ts`, `utils.ts`
- `src/app/globals.css` — design tokens (colours, fonts) from the Velmora design system

## SEO approach
Server Components and static prerendering by default; `next/font` (self-hosted, no layout shift);
`next/image` (AVIF/WebP); Metadata API, canonical URLs, Open Graph, sitemap, robots, JSON-LD.
Client JS (e.g. `motion`) only inside small interactive components.
