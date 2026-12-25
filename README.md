# Tradeside Studio website

Static site for https://tradesidestudio.com, hosted on Cloudflare Workers.

- `index.html` — homepage (inline CSS + JS, contact form)
- `roofing/`, `plumbing/`, `hvac/` — concept demo sites (fictional businesses)
- `img/` — preview images (`og.jpg` is the social share image)
- `worker/index.js` — contact form handler (`POST /api/contact`): saves each request in the
  D1 database `tradeside-leads` and emails it to zack@tradesidestudio.com
- `wrangler.jsonc` — Cloudflare settings; `.assetsignore` — files that are never published

No build step. Workflow: open a pull request → preview → merge to `main` → Cloudflare deploys.
Run locally: `npx wrangler d1 migrations apply DB --local && npx wrangler dev`.

`netlify.toml` and the `data-netlify` form attributes keep the old Netlify copy working as a fallback.
