"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "safety", label: "Safety" },
  { id: "transport", label: "Getting around" },
  { id: "food", label: "Eat & drink" },
  { id: "activities", label: "Activities" },
  { id: "stay", label: "Where to stay" },
  { id: "map", label: "Map" },
  { id: "neighbourhoods", label: "Neighbourhoods" },
  { id: "itinerary", label: "Build a trip" },
];

export default function SectionNav() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="-mx-5 border-y border-ink/10 bg-cream/85 backdrop-blur-md sm:-mx-8 lg:-mx-12">
      <div className="container-edge flex gap-1 overflow-x-auto py-3">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={clsx(
              "rounded-full whitespace-nowrap px-3 py-1.5 text-xs font-medium transition",
              active === s.id
                ? "bg-ink text-cream"
                : "text-ink/60 hover:text-ink",
            )}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
