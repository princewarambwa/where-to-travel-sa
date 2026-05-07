"use client";

import { useState } from "react";
import { personas, type Persona, type PersonaTip } from "@/data/types";
import clsx from "clsx";

type Props = {
  sections: { id: string; label: string; tips: PersonaTip; intro?: string }[];
};

export default function PersonaSwitch({ sections }: Props) {
  const [active, setActive] = useState<Persona>("budget");

  return (
    <div>
      {/* Sticky persona bar */}
      <div className="sticky top-16 z-30 -mx-5 mb-10 border-y border-ink/10 bg-cream/90 backdrop-blur-md sm:-mx-8 lg:-mx-12">
        <div className="container-edge flex items-center gap-2 overflow-x-auto py-3 sm:gap-3">
          <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute sm:block">
            I&rsquo;m travelling as
          </span>
          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={clsx(
                "chip whitespace-nowrap",
                active === p.id && "chip-active",
              )}
            >
              <span aria-hidden>{p.emoji}</span>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-20">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="reveal scroll-mt-32">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                  Section · {s.id}
                </div>
                <h2 className="display-3 mt-3">{s.label}</h2>
                {s.intro && (
                  <p className="mt-4 text-base leading-relaxed text-ink/70">
                    {s.intro}
                  </p>
                )}
              </div>
              <div className="md:col-span-8">
                <div className="rounded-sm border border-ink/10 bg-white/60 p-7 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl" aria-hidden>
                      {personas.find((p) => p.id === active)?.emoji}
                    </span>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                      For the {personas.find((p) => p.id === active)?.label}
                    </div>
                  </div>
                  <p className="mt-5 font-serif text-2xl leading-snug tracking-tight md:text-3xl">
                    {s.tips[active]}
                  </p>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
