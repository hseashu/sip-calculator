# SIP Calculator — by Tech_Ashu

A modern, fast, mobile-first SIP calculator with:

- SIP Returns + yearly breakdown + inflation-adjusted value
- Target Planner (reverse SIP)
- Step-up SIP
- Lumpsum
- Dark / Light theme (localStorage)
- Web Share API + clipboard fallback
- PWA installable, offline-ready
- SEO meta + JSON-LD

## Run locally
Just open `index.html` in your browser, or:

    npx serve .

## Deploy on Cloudflare Pages
1. Push repo to GitHub.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo. Framework preset: **None**. Build command: *(empty)*.
   Output directory: `/`.
4. Deploy — done. Every `git push` auto-deploys.
5. Add custom domain in **Custom domains** tab (free SSL).

## Structure
See folder tree above. Load order of JS is in `index.html` bottom.