import type { Neighbourhood } from "@/data/types";

export default function NeighbourhoodGrid({ items }: { items: Neighbourhood[] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-sm bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
      {items.map((n) => (
        <div key={n.name} className="bg-cream p-7 transition hover:bg-white">
          <h3 className="font-serif text-2xl tracking-tight">{n.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{n.vibe}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {n.goodFor.map((g) => (
              <span
                key={g}
                className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[11px] text-ink/70"
              >
                {g}
              </span>
            ))}
          </div>
          {n.avoid && (
            <div className="mt-5 border-t border-ink/10 pt-4 text-xs text-protea-500">
              <span className="font-mono uppercase tracking-[0.18em]">Avoid · </span>
              {n.avoid}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
