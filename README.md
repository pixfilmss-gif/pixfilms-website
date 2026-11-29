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

## Deploy (GitHub → Hostinger → Cloudflare)

> **Who can update the site:** only the **pixfilmss@gmail.com** GitHub account. The repo is private and that account owns it. Hosting, domain and Cloudflare stay on **globalresearchcenters@gmail.com**.

### A) Private GitHub repo (pixfilmss@gmail.com)
1. Sign in to github.com as **pixfilmss@gmail.com** → **New repository**.
2. Name `pixfilms-website`, set it to **Private**, and leave README, .gitignore and licence unticked → **Create**.
3. In this folder (`pix-films-astro`):
   ```
   git config user.name "PIX FILMS"
   git config user.email "pixfilmss@gmail.com"
   git remote add origin https://github.com/<pixfilms-username>/pixfilms-website.git
   git branch -M main
   git push -u origin main
   ```
   When asked, sign in to GitHub in the browser. `.gitignore` keeps `node_modules/`, `dist/`, `.astro/` and `.env` out of the repo.
4. Repo → **Settings → Collaborators**: add no one else. Only this account can change the site.

### B) Build and upload to Hostinger (globalresearchcenters@gmail.com)
1. `npm install` (first time only), then `npm run build`.
2. `dist/` is now the whole website: HTML, `assets/`, `.htaccess`, `404.html`, `robots.txt`, `sitemap.xml`. It contains no source maps, `.env` or `node_modules`.
3. hPanel → **Websites → pixfilmsbd.com → File Manager → public_html**.
4. Delete the old files in `public_html` (keep `.well-known` if it is there).
5. Upload **everything inside `dist/`**, not the `dist` folder itself. Tip: zip the contents of dist, upload the zip, then right-click → Extract.
6. Turn on **Show hidden files** and check that `.htaccess` is in `public_html`.
7. Open https://pixfilmsbd.com/works and the contact page to confirm.

### C) Cloudflare (globalresearchcenters@gmail.com)
1. dash.cloudflare.com → **Add a domain** → `pixfilmsbd.com` → **Free** plan.
2. Cloudflare shows two nameservers. At the domain registrar (hPanel → **Domains → pixfilmsbd.com → DNS / Nameservers → Change nameservers**), replace the current ones with those two. It can take a few hours to switch.
3. Cloudflare → **DNS → Records**:
   - `A` · `@` · *Hostinger server IP* (hPanel → Hosting → **Plan details / Website details**) · Proxied (orange cloud)
   - `CNAME` · `www` · `pixfilmsbd.com` · Proxied
   - Delete any old A/AAAA records that point somewhere else. Keep MX/TXT records if email uses this domain.
4. Hostinger: hPanel → **Security → SSL** → install the free SSL for pixfilmsbd.com (Full (Strict) needs a valid certificate on the server).
5. Cloudflare → **SSL/TLS → Overview** → **Full (strict)**.
6. **SSL/TLS → Edge Certificates**: turn on **Always Use HTTPS** and **Automatic HTTPS Rewrites**. Once the site loads over https with no errors, turn on **HSTS** (max-age 12 months, include subdomains, no preload at first).
7. After every new upload: Cloudflare → **Caching → Configuration → Purge Everything**. HTML already revalidates, so this is only needed for images or video that kept the same filename.

### Updating the site later
Edit the files in `src/content/` → `npm run build` → commit and push to GitHub (pixfilmss@gmail.com) → upload the new `dist/` contents to `public_html` → purge the Cloudflare cache.

## Security (checked 2026-11-29)
- Astro 7.4.13: `npm audit` reports 0 vulnerabilities. Astro 5.18.2 carried 1 critical and 3 high advisories.
- three.js is self-hosted (`public/assets/js/vendor/`), so the site loads no third-party script.
- A strict Content-Security-Policy and Cross-Origin-Opener-Policy are sent by both `.htaccess` (Hostinger) and `_headers` (Cloudflare Pages). Do not add inline `<script>` or `style="..."` to pages: the CSP blocks them. Use a file in `public/assets/js/` or a class in `pix.css`.
- GitHub Actions (`.github/workflows/build.yml`) audits and builds every push. Download the ready `dist` as **site-dist** from the run's Artifacts.

## Still missing (the site works without these)
- `showreel-2024.mp4` and its poster still: the homepage showreel still plays the older `pix-showreel.mp4`.
- BTS photos: there is no BTS section until they arrive.
- Brand stills for Energypac, Rupchanda, Link3 × Pathao and Link3 × Pretty Group: these appear only in the Client Films list on Works, linked to Facebook.
- The brand name for the jewellery storyboard ("Royal Gene" or "Royal Orné"?), so it is shown without one.
