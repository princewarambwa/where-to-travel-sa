# Where to Travel SA — revamped

Editorial, local-first travel platform for South Africa. Cape Town, Durban,
Johannesburg, Pretoria.

## Stack

- **Next.js 14** (App Router, TS strict)
- **Tailwind CSS 3.4** with a Cape Town–rooted palette
- **Leaflet + react-leaflet** for the interactive city map (free OSM/CARTO tiles, no API key)
- **Framer Motion** + custom IntersectionObserver for editorial reveals
- **lucide-react** icons (no emoji decorations)
- Static-rendered pages — every city is shipped pre-built

## Features

- Cinematic parallax hero on home and each city page
- Persona switcher (Budget · Luxury · Business · Family · Adventure) replaces the previous AI chat with locally-authored advice for every section
- Interactive map with category filters and hand-placed POIs
- Itinerary builder with 1–7 day planning, localStorage persistence and share links
- Booking widgets with affiliate-honest links to Booking.com, Skyscanner, GetYourGuide
- Editorial section nav with active-section detection
- Long-read article cards, signature parallax day-in-the-life panels
- Newsletter cap, accessible form fields, mobile-optimised

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

```bash
vercel --prod
```

## Routes

- `/` — homepage
- `/cape-town`, `/durban`, `/johannesburg`, `/pretoria` — city guides
- `/itinerary` — multi-city trip planner
- `/about`, `/partner-hub`
- `/not-found` (404)

## Project layout

```
app/                   App Router routes
  layout.tsx           Root layout, fonts, header/footer
  page.tsx             Homepage
  [city]/page.tsx      Each city page
  itinerary/page.tsx   Trip planner
  about/page.tsx
  partner-hub/page.tsx
components/            Shared UI
  Header.tsx
  Footer.tsx
  HeroParallax.tsx     Homepage hero
  CityHero.tsx         City page hero
  CityPage.tsx         Composes a full city page
  CityCard.tsx         Homepage city card
  PersonaSwitch.tsx    Persona-aware tip viewer
  CityMap.tsx          Leaflet map + filters
  ItineraryBuilder.tsx 1–7 day trip planner
  ItineraryHub.tsx     Multi-city planner page
  BookingWidget.tsx    Booking / flights / tours tabs
  GalleryStrip.tsx     Horizontal photo gallery
  NeighbourhoodGrid.tsx
  SafetyMeter.tsx      Animated safety bars
  SectionNav.tsx       Sticky in-page nav
  RevealOnScroll.tsx
data/
  types.ts             TypeScript model
  cities.ts            All city content
```

## Design notes

- **Typography:** Fraunces (editorial serif, optical sizing) for display + Inter for body + JetBrains Mono for the tiny eyebrow caps
- **Palette:** Atlantic blues, sandstone, fynbos green, protea reddish-coral on a warm cream ground
- No emojis in UI chrome (only used semantically as persona icons in the prior site, retained as a familiar affordance)
- All copy hand-written. No AI. No scraped reviews.
