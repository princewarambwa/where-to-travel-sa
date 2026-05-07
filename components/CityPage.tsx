import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { City } from "@/data/types";
import CityHero from "@/components/CityHero";
import SectionNav from "@/components/SectionNav";
import PersonaSwitch from "@/components/PersonaSwitch";
import SafetyMeter from "@/components/SafetyMeter";
import GalleryStrip from "@/components/GalleryStrip";
import NeighbourhoodGrid from "@/components/NeighbourhoodGrid";
import CityMap from "@/components/CityMap";
import ItineraryBuilder from "@/components/ItineraryBuilder";
import BookingWidget from "@/components/BookingWidget";

export default function CityPage({ city }: { city: City }) {
  return (
    <>
      <CityHero city={city} />

      {/* Section nav */}
      <div className="container-edge -mt-10 relative z-20">
        <SectionNav />
      </div>

      {/* Editorial intro */}
      <section className="container-edge py-24 md:py-32" id="overview">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              Welcome to
            </div>
            <h2 className="mt-3 font-serif text-4xl tracking-tight">
              {city.name}.
            </h2>
          </div>
          <div className="md:col-span-9">
            <p className="font-serif text-2xl leading-relaxed tracking-tight md:text-[28px] md:leading-[1.4]">
              {city.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="reveal pb-12">
        <div className="container-edge mb-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
            Photographic
          </div>
          <h2 className="display-3 mt-3">A portrait, in twelve frames</h2>
        </div>
        <GalleryStrip pois={city.pois} />
      </section>

      {/* Persona switch */}
      <section className="container-edge py-24">
        <PersonaSwitch
          sections={[
            {
              id: "overview-tips",
              label: "How to think about this trip",
              tips: city.overview,
              intro: `Each piece of advice on this page is shown for the way you're travelling. Switch your persona to see ${city.name} through the lens that matters to you.`,
            },
          ]}
        />
      </section>

      {/* Safety */}
      <section id="safety" className="bg-ink text-cream">
        <div className="container-edge py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/60">
                Section 02
              </div>
              <h2 className="display-3 mt-3">Safety, honestly</h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70">
                Neighbourhood-level numbers we update quarterly with local
                editors. We don&rsquo;t round up to flatter the city.
              </p>
            </div>
            <div className="md:col-span-8 space-y-9">
              <SafetyMeter label="Daytime" value={city.safety.daytime} />
              <SafetyMeter label="Night" value={city.safety.night} delay={120} />
              <SafetyMeter
                label="Tourist areas"
                value={city.safety.tourist}
                delay={240}
              />
              <div className="rounded-sm border border-cream/15 p-7">
                <PersonaInline tips={city.safety.tips} variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transport / Food / Activities / Stay - persona switch sections */}
      <section className="container-edge py-24">
        <PersonaSwitch
          sections={[
            { id: "transport", label: "Getting around", tips: city.transport },
            { id: "food", label: "Eat & drink", tips: city.food },
            { id: "activities", label: "What to do", tips: city.activities },
            { id: "stay", label: "Where to stay", tips: city.stay },
          ]}
        />
      </section>

      {/* Map */}
      <section id="map" className="bg-sand-50">
        <div className="container-edge py-24">
          <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                Hand-placed pins
              </div>
              <h2 className="display-3 mt-3">{city.name} on the map</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink/70 md:justify-self-end">
              Every pin written and located by an editor. Filter by category;
              tap any marker for the back-pocket version of the story.
            </p>
          </div>
          <CityMap
            pois={city.pois}
            center={{ lat: city.coordinates.lat, lng: city.coordinates.lng }}
            zoom={city.coordinates.zoom}
          />
        </div>
      </section>

      {/* Neighbourhoods */}
      <section id="neighbourhoods" className="container-edge py-24">
        <div className="mb-10 reveal">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
            On the ground
          </div>
          <h2 className="display-3 mt-3">The neighbourhoods that matter</h2>
        </div>
        <NeighbourhoodGrid items={city.neighbourhoods} />
      </section>

      {/* Signature experience */}
      <section
        className="parallax-bg relative h-[78vh] min-h-[520px]"
        style={{ backgroundImage: `url(${city.signatureExperience.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />
        <div className="container-edge relative z-10 flex h-full flex-col justify-end pb-20 text-cream">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/70">
            A perfect day
          </div>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">
            {city.signatureExperience.title}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85">
            {city.signatureExperience.blurb}
          </p>
        </div>
      </section>

      {/* Itinerary builder */}
      <section id="itinerary" className="bg-cream">
        <div className="container-edge py-24">
          <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end reveal">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                Plan it yourself
              </div>
              <h2 className="display-3 mt-3">Build a {city.name} trip</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink/70 md:justify-self-end">
              Tap any spot to slot it into a day. Saves automatically to your
              browser and gives you a copy-paste shareable link.
            </p>
          </div>
          <ItineraryBuilder
            pois={city.pois}
            citySlug={city.slug}
            cityName={city.name}
          />
        </div>
      </section>

      {/* Booking widget */}
      <section className="container-edge py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              Ready to book
            </div>
            <h2 className="display-3 mt-3">
              We&rsquo;ve done the legwork. Book through our partners.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
              Affiliate-honest. We earn a small fee on bookings made through
              these widgets, which keeps this site free of paywalls and
              algorithmic noise. We&rsquo;ll always tell you when there&rsquo;s a cheaper
              way.
            </p>
          </div>
          <div className="md:col-span-7">
            <BookingWidget city={city.name} />
          </div>
        </div>
      </section>

      {/* Long reads */}
      <section className="container-edge py-24">
        <div className="mb-10 reveal">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
            From the editors
          </div>
          <h2 className="display-3 mt-3">More from {city.name}</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {city.articles.map((a, i) => (
            <article
              key={i}
              className="group reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-ink/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.image}
                  alt=""
                  className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                {a.category} · {a.readTime}
              </div>
              <h3 className="mt-3 font-serif text-2xl leading-snug tracking-tight transition group-hover:text-atlantic-600">
                {a.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {a.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Cross-sell */}
      <section className="border-t border-ink/10 bg-cream">
        <div className="container-edge py-16">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
            Continue exploring
          </div>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
              Three more cities you should not skip
            </h2>
            <Link href="/" className="btn-secondary">
              Back to home <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function PersonaInline({
  tips,
  variant = "light",
}: {
  tips: City["safety"]["tips"];
  variant?: "light" | "dark";
}) {
  // Static inline summary — show all 5 personas as compact tips
  const order: (keyof typeof tips)[] = [
    "budget",
    "luxury",
    "business",
    "family",
    "adventure",
  ];
  const labels: Record<string, string> = {
    budget: "Budget",
    luxury: "Luxury",
    business: "Business",
    family: "Family",
    adventure: "Adventure",
  };
  const emoji: Record<string, string> = {
    budget: "💰",
    luxury: "✨",
    business: "💼",
    family: "👨‍👩‍👧",
    adventure: "🥾",
  };
  return (
    <div className="grid gap-7 md:grid-cols-2">
      {order.map((k) => (
        <div key={k}>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">
            <span aria-hidden>{emoji[k]}</span> {labels[k]}
          </div>
          <p className="mt-2 text-sm leading-relaxed">{tips[k as keyof typeof tips]}</p>
        </div>
      ))}
    </div>
  );
}
