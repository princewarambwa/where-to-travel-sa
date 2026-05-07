"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export default function HeroParallax() {
  const [y, setY] = useState(0);

  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative h-[100vh] min-h-[640px] overflow-hidden">
      {/* Background image with subtle parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${y * 0.35}px, 0) scale(${1 + y * 0.0002})`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=2600&q=85&auto=format&fit=crop"
          alt="Table Mountain at golden hour"
          className="h-[120%] w-full object-cover"
        />
      </div>

      {/* Atmospheric gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/10 to-cream" />

      {/* Editorial overlay */}
      <div className="container-edge relative z-10 flex h-full flex-col">
        <div className="flex-1" />
        <div
          className="max-w-5xl text-cream"
          style={{
            transform: `translate3d(0, ${y * -0.15}px, 0)`,
            opacity: Math.max(0, 1 - y / 600),
          }}
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/80">
            Issue 04 · Autumn 2026
          </div>
          <h1 className="mt-6 display-1 max-w-5xl">
            South Africa,
            <br />
            <span className="italic font-light">told by people who live here.</span>
          </h1>
          <p className="lead mt-8 max-w-2xl text-cream/85">
            Honest local guides, hand-built itineraries and interactive maps for
            Cape Town, Durban, Johannesburg and Pretoria. Not a single
            algorithm involved.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/cape-town" className="btn-primary !bg-cream !text-ink hover:!bg-sand-200">
              Start with Cape Town
            </Link>
            <Link href="/itinerary" className="btn-secondary !border-cream/40 !text-cream hover:!bg-cream hover:!text-ink">
              Build a trip
            </Link>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pb-10 text-cream/70">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em]">
            Scroll
            <ArrowDown size={12} className="ml-2 inline" />
          </div>
          <div className="hidden font-mono text-[11px] uppercase tracking-[0.22em] md:block">
            33°55&apos;S · 18°25&apos;E · Cape Town
          </div>
        </div>
      </div>
    </section>
  );
}
