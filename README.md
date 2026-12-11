# 3DPLUS Photography & Printing — Website

Official website for **3DPLUS Photography & Printing**, a photo studio and
printing business at Akala Expressway, Kuola, Ibadan, Nigeria.

## What's inside
| Path | Purpose |
|---|---|
| `index.html` | The whole site (all pages are sections shown by the script) |
| `assets/app.js` | Page switching, booking wizard, galleries, animations |
| `assets/img/` | Photos (optimised JPEG) |
| `assets/video/` | Showreel and printing videos (MP4, H.264) with poster images |
| `404.html` | Friendly "page not found" page |
| `robots.txt`, `sitemap.xml` | Search-engine instructions |
| `_headers` | Security headers for Netlify / Cloudflare Pages |
| `SECURITY.md`, `LICENSE` | Security policy and licence |

Pages: Home, Work (portfolio), Pricing, Printing, Services, Booking,
Contact, Founder.

## Run it locally
```bash
cd 3dplus-site
python3 -m http.server 8000
# open http://localhost:8000
```
No build step, no packages to install.

## Publish on GitHub Pages (free, HTTPS)
1. Create a new repository, e.g. `3dplus-site`, and upload this folder's contents.
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Your site will be at `https://YOUR-USERNAME.github.io/3dplus-site/`.

## Before going live — replace the placeholders
Search for `YOUR-USERNAME` and replace it with your GitHub username in:
- `index.html` (canonical link, Open Graph URL and image, JSON-LD)
- `robots.txt` and `sitemap.xml`

If you use a custom domain, use that address instead everywhere.

## Editing content
- **Text, prices, services:** in `index.html` (search for the text you want).
- **Prices:** the Pricing section in `index.html`.
- **Booking time slots:** the `TIMES` list in `assets/app.js`.
- **Photos:** replace a file in `assets/img/` keeping the same name, or add a
  new file and reference it.
- **Videos:** replace `assets/video/showreel.mp4` or `printing.mp4`. Keep files
  under about 5 MB and 720 px high for fast loading.
- **Photo keys:** `const IM` in `assets/app.js` maps short names to image paths.

## Search visibility (SEO) checklist
- [ ] Replace `YOUR-USERNAME` (see above) and submit `sitemap.xml` in **Google Search Console**.
- [ ] Create a **Google Business Profile** for the studio and printing business. Local
      search results depend heavily on this, and on Google reviews.
- [ ] Ask happy clients to leave reviews on Google (keep the link handy: the
      "Rate us on Google" button on the homepage).
- [ ] Keep the Instagram, WhatsApp and address details identical everywhere.

## Security notes
- The site is static: there is no server, database or user login to attack.
- The page sends a Content Security Policy and blocks forms from posting data.
- Booking and contact details go to WhatsApp directly. The site stores nothing.
- See `SECURITY.md` to report a problem.

## Licence
All rights reserved. See `LICENSE`.
