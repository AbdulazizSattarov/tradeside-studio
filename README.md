# Tradeside Studio website

Static site for https://tradesidestudio.com, hosted on Cloudflare Workers.

- `index.html` — homepage; styles in `css/home.css`, behaviour in `js/home.js` (contact form, menu, scroll effects)
- `src/house.js` → `js/house.js` — the 3D house (three.js, bundled; rebuild command is in the source file)
- `img/home/` — screenshots of the demo sites used on the homepage
- `roofing/`, `plumbing/`, `hvac/` — concept demo sites (fictional businesses)
- `img/` — preview images (`og.jpg` is the social share image)
- `worker/index.js` — contact form handler (`POST /api/contact`): saves each request in the
  D1 database `tradeside-leads` and emails it to zack@tradesidestudio.com
- `wrangler.jsonc` — Cloudflare settings; `.assetsignore` — files that are never published

No build step, except for `js/house.js`. Workflow: open a pull request → preview → merge to `main` → Cloudflare deploys.
Run locally: `npx wrangler d1 migrations apply DB --local && npx wrangler dev`.

`netlify.toml` and the `data-netlify` form attributes keep the old Netlify copy working as a fallback.
