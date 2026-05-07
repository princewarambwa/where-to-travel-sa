import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { City } from "@/data/types";

export default function CityCard({
  city,
  priority = false,
}: {
  city: City;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/${city.slug}`}
      className="group relative block overflow-hidden rounded-sm bg-ink reveal"
    >
      <div className="relative aspect-[5/6] md:aspect-[4/5]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={city.hero}
          alt={city.heroAlt}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover opacity-90 transition duration-1000 group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-7 text-cream md:p-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/70">
            {city.province}
          </div>
          <h3 className="mt-3 font-serif text-4xl leading-none tracking-tightest md:text-6xl">
            {city.name}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/85">
            {city.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/70">
            <span>Best · {city.meta.bestTime}</span>
            <span className="opacity-50">·</span>
            <span>{city.meta.airport.split(" — ")[0]}</span>
            <span className="opacity-50">·</span>
            <span>{city.meta.dailyBudget}</span>
          </div>

          <div className="mt-7 inline-flex items-center gap-2 text-sm text-cream/90">
            <span className="border-b border-cream/40 pb-0.5 transition group-hover:border-cream">
              Read the guide
            </span>
            <ArrowUpRight
              size={16}
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
