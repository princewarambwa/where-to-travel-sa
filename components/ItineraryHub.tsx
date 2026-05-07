"use client";

import { useState } from "react";
import type { City } from "@/data/types";
import ItineraryBuilder from "@/components/ItineraryBuilder";
import clsx from "clsx";

export default function ItineraryHub({ cities }: { cities: City[] }) {
  const [active, setActive] = useState(cities[0].slug);
  const city = cities.find((c) => c.slug === active)!;

  return (
    <>
      <section className="border-b border-ink/10 bg-cream">
        <div className="container-edge py-24">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
            Trip planner · Beta
          </div>
          <h1 className="mt-4 display-1 max-w-4xl">
            Build a trip the way locals would.
          </h1>
          <p className="lead mt-7 max-w-2xl">
            Pick a city. Tap places onto days. Save the link, share it with
            your travelling partner, refine it before you go. We keep your plan
            on this device &mdash; no account, no email, no nag.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {cities.map((c) => (
              <button
                key={c.slug}
                onClick={() => setActive(c.slug)}
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  active === c.slug
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/20 hover:border-ink",
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-edge py-16">
        <ItineraryBuilder
          pois={city.pois}
          citySlug={city.slug}
          cityName={city.name}
        />
      </section>
    </>
  );
}
