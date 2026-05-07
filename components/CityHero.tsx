"use client";

import { useEffect, useState } from "react";
import type { City } from "@/data/types";

export default function CityHero({ city }: { city: City }) {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${y * 0.3}px, 0) scale(${1 + y * 0.0002})`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={city.hero} alt={city.heroAlt} className="h-[110%] w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/10 to-cream" />

      <div className="container-edge relative z-10 flex h-full flex-col">
        <div className="flex-1" />
        <div
          className="text-cream"
          style={{
            transform: `translate3d(0, ${y * -0.12}px, 0)`,
            opacity: Math.max(0, 1 - y / 600),
          }}
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/85">
            City guide · {city.province} · {city.coordinates.lat.toFixed(2)}°S
          </div>
          <h1 className="mt-6 display-1">{city.name}</h1>
          <p className="lead mt-6 max-w-2xl text-cream/85">{city.tagline}</p>
        </div>

        {/* Meta strip */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-cream/15 backdrop-blur md:grid-cols-5 mb-10">
          <Meta label="Best time" value={city.meta.bestTime} />
          <Meta label="Daily budget" value={city.meta.dailyBudget} />
          <Meta label="Airport" value={city.meta.airport} />
          <Meta label="Languages" value={city.meta.language} />
          <Meta label="Currency" value={city.meta.currency} />
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-ink/65 px-5 py-5 backdrop-blur-md">
      <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-cream/60">
        {label}
      </div>
      <div className="mt-1.5 text-sm text-cream">{value}</div>
    </div>
  );
}
