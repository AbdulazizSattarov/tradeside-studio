# Tradeside Studio website

Static site for https://tradesidestudio.com, hosted on Netlify.

- `index.html` — homepage (inline CSS + JS, Netlify Forms form named `contact`)
- `roofing/`, `plumbing/`, `hvac/` — concept demo sites (fictional businesses)
- `img/` — preview images (`og.jpg` is the social share image)

No build step: Netlify publishes the repo root (`netlify.toml`).
Workflow: open a pull request → Netlify deploy preview → merge to `main` → production.
