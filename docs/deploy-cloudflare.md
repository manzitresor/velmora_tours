# Deploying to Cloudflare Workers

The site runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`).

## Commands

- `npm run preview`: build and run locally in the Workers runtime (http://localhost:8787)
- `npm run deploy`: build and deploy (needs `npx wrangler login` first)

## Workers Builds (deploy from GitHub)

In dash.cloudflare.com: Workers & Pages, Create, Import a repository, choose `velmora_tours`.

- Production branch: `main`
- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Worker name must match `name` in `wrangler.jsonc` (`velmora`)

Build variables (Settings, Build, Variables and secrets):

- `NEXT_PUBLIC_SITE_URL`: the live URL, e.g. `https://velmora.example.com`

Runtime variables and secrets (Settings, Variables and secrets):

- `RESEND_API_KEY` (secret)
- `INQUIRY_TO_EMAIL`
- `INQUIRY_FROM_EMAIL`

## Notes

- `cacheComponents` is switched off in `next.config.ts` because Cloudflare's adapter does not fully support it yet (pages returned 500 in local Workers preview). The site is fully static, so nothing is lost.
- Images are optimised through the `IMAGES` binding in `wrangler.jsonc`.
- Live address: https://velmora.manzitre.workers.dev. `npm run deploy` reads `NEXT_PUBLIC_SITE_URL` from `.env.local`; update it there and redeploy when a custom domain is added.
- Prerendered pages are served from static assets (`open-next.config.ts`), which keeps CPU use near the free plan's limit of 10 ms per request. This cache is read-only, so content changes need a redeploy.
- Version two test site: https://velmora-v2.manzitre.workers.dev, deployed from the `version-two` branch with `npm run deploy:v2` (`wrangler.v2.jsonc`). It sends a no-index header. Do not use `npm run deploy` on this branch: that replaces the live site.
