# PIX FILMS Website (Astro, static "Local Model")

Website & UI/UX by **Alorjatra**: https://alorjatra.com · hello.alorjatra@gmail.com

## Run on your computer
```
npm install
npm run dev        # http://localhost:4321 (live edit)
npm run build      # builds the final site into dist/
npm run preview    # check the built site
```

## Edit content (admin = whoever controls the GitHub repo)
Only the owner of the GitHub repository (pixfilmss@gmail.com account) can change the live site.
There is no public admin page, so there is nothing to hack.

| What | Where |
|---|---|
| Works / projects | `src/content/works/*.md` (one file per project) |
| Services | `src/content/services/*.md` |
| Client logos (hero marquee) | `src/content/clients.json` + image in `public/assets/clients/` |
| Email, phone, address, credit | `src/site.ts` |
| Pages | `src/pages/*.astro` |
| Styles / scripts | `public/assets/css/pix.css`, `public/assets/js/` |

Do **not** edit the block between `HOME HERO` and `END HERO ART` in `pix.css`, or `hero-stage.js`: they drive the projector hero.
After changing CSS/JS, bump `assetVersion` in `src/site.ts`.

### Add a project
Create `src/content/works/my-film.md`:
```
---
title: My Film
category: tvc        # tvc | branded | ai | hybrid | film | documentary
label: TV Commercial · 2026
cover: assets/img/my-film.jpg       # put the image in public/assets/img/
video: assets/video/my-film.mp4     # optional
order: 7
homepage: false      # true = also show on the home page
---
```

## Deploy (Hostinger + Cloudflare + GitHub)
1. **GitHub** (pixfilmss@gmail.com): create an empty private repo `pix-films-website`, then in this folder:
   ```
   git remote add origin https://github.com/<pixfilms-username>/pix-films-website.git
   git push -u origin main
   ```
2. **Build**: `npm run build` → upload everything inside `dist/` to Hostinger `public_html/`
   (hPanel → File Manager), or use hPanel → Advanced → GIT to pull from the repo.
3. **Domain + Cloudflare** (globalresearchcenters@gmail.com account): add the domain in Cloudflare,
   change the nameservers at the registrar to the two Cloudflare gives you, then add DNS
   `A @ → Hostinger IP` and `CNAME www → your-domain` (copy the IP from hPanel). Turn on SSL "Full".
4. Domain is set to **pixfilmsbd.com** in `astro.config.mjs` (canonical URLs, sitemap.xml, robots.txt).
