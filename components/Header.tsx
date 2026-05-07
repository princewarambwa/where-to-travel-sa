"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Compass } from "lucide-react";

const cities = [
  { name: "Cape Town", slug: "cape-town" },
  { name: "Durban", slug: "durban" },
  { name: "Johannesburg", slug: "johannesburg" },
  { name: "Pretoria", slug: "pretoria" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-edge flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-cream transition group-hover:bg-atlantic-600">
            <Compass size={16} strokeWidth={1.5} />
          </span>
          <div className="leading-tight">
            <div className="font-serif text-lg tracking-tight">Where to Travel</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
              South Africa
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="px-3 py-2 text-sm text-ink/80 transition hover:text-ink"
            >
              {c.name}
            </Link>
          ))}
          <span className="mx-1 h-4 w-px bg-ink/15" />
          <Link
            href="/itinerary"
            className="px-3 py-2 text-sm text-ink/80 transition hover:text-ink"
          >
            Itinerary
          </Link>
          <Link
            href="/about"
            className="px-3 py-2 text-sm text-ink/80 transition hover:text-ink"
          >
            About
          </Link>
          <Link href="/partner-hub" className="btn-primary ml-2 !py-2 !px-4 !text-xs">
            Partner Hub
          </Link>
        </nav>

        <button
          aria-label="Open menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-cream md:hidden">
          <div className="container-edge flex flex-col gap-1 py-4">
            {cities.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base hover:bg-ink/5"
              >
                {c.name}
              </Link>
            ))}
            <div className="my-2 h-px bg-ink/10" />
            <Link href="/itinerary" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5">Itinerary builder</Link>
            <Link href="/about" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5">About</Link>
            <Link href="/partner-hub" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
              Partner Hub
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
