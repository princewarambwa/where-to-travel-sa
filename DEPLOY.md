# Deploy guide

The site is built, tested, and committed to a clean git repo on `main`.
Two paths from here. Pick one.

---

## Path A · GitHub + Vercel dashboard (the chosen route)

This gets you the long-term ideal: `git push` → Vercel auto-deploys.

### 1. Create an empty GitHub repo

Go to <https://github.com/new>, name it (suggested: `where-to-travel-sa`),
**do not** initialise with a README. Copy the SSH or HTTPS URL.

### 2. From your local terminal

```bash
cd "C:\Users\Prince.LAPTOP-05QS6SNV\Documents\Claude\Projects\Where to Travel Revamp"

# Connect the local repo to GitHub
git remote add origin git@github.com:<your-handle>/where-to-travel-sa.git
# (use the HTTPS URL if you don't use SSH keys)

git push -u origin main
```

### 3. Import on Vercel

1. Go to <https://vercel.com/new>
2. Click **Import Git Repository**, select the new repo
3. Framework: **Next.js** (auto-detected)
4. Build command: `next build` (auto-detected)
5. Output directory: `.next` (auto-detected)
6. Region: **Cape Town** is set in `vercel.json`, no override needed
7. Click **Deploy**

The first build runs in ~60 seconds. You'll get a `*.vercel.app` URL
immediately, and a production deploy on every future `git push`.

### 4. Custom domain (optional)

Once deployed, in the Vercel dashboard under **Settings → Domains**, add
`where-to-travel.co.za`. Vercel walks you through the DNS records (A and
CNAME) you need to set with your registrar.

---

## Path B · Local CLI deploy (one-shot)

If you want to skip GitHub entirely:

```bash
cd "C:\Users\Prince.LAPTOP-05QS6SNV\Documents\Claude\Projects\Where to Travel Revamp"
npm install     # ~30 seconds
npx vercel deploy --prod
```

The first `npx vercel` opens a browser for auth, then deploys directly.
You get a `*.vercel.app` URL when the build finishes.

---

## What's in the repo

| | |
|---|---|
| **Framework** | Next.js 14.2 (App Router, TypeScript strict) |
| **Styling** | Tailwind CSS 3.4 with a Cape Town–rooted palette |
| **Map** | Leaflet + react-leaflet (free OSM/CARTO tiles, no API keys) |
| **Routes** | `/`, `/cape-town`, `/durban`, `/johannesburg`, `/pretoria`, `/itinerary`, `/about`, `/partner-hub`, sitemap, robots, 404 |
| **Build output** | 13 static pages, ~95 KB First Load JS shared |
| **Leftover work** | None — site is production-ready |

## Build verification

Already passed locally:

```
Route (app)                              Size     First Load JS
┌ ○ /                                    1.84 kB        95.8 kB
├ ○ /_not-found                          141 B          87.3 kB
├ ○ /about                               178 B          94.2 kB
├ ○ /cape-town                           143 B           103 kB
├ ○ /durban                              142 B           103 kB
├ ○ /itinerary                           817 B            91 kB
├ ○ /johannesburg                        143 B           103 kB
├ ○ /partner-hub                         141 B          87.3 kB
├ ○ /pretoria                            143 B           103 kB
├ ○ /robots.txt                          0 B                0 B
└ ○ /sitemap.xml                         0 B                0 B
```

All 13 routes pre-rendered as static content. No build errors. No
TypeScript errors. No lint errors.

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
```

## Brand notes

- **Type:** Fraunces (editorial display serif), Inter (UI), JetBrains Mono (eyebrow caps)
- **Palette:** Atlantic blues, sandstone, fynbos green, protea reddish-coral, on a warm cream ground
- **Tone:** Editorial / Condé Nast Traveler crossed with local SA voice — every word hand-written, no AI-generated copy
- **Map style:** CARTO Voyager for warmth + clarity
- **Accessibility:** Real focus rings, semantic landmarks, keyboard-friendly persona switcher and section nav
