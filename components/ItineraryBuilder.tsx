"use client";

import { useEffect, useMemo, useState } from "react";
import type { POI } from "@/data/types";
import { Plus, Trash2, Calendar, Share2 } from "lucide-react";
import clsx from "clsx";

type Day = { id: number; pois: string[] };

export default function ItineraryBuilder({
  pois,
  citySlug,
  cityName,
}: {
  pois: POI[];
  citySlug: string;
  cityName: string;
}) {
  const STORAGE_KEY = `wtt-itinerary-${citySlug}`;
  const [days, setDays] = useState<Day[]>([{ id: 1, pois: [] }]);
  const [active, setActive] = useState(1);
  const [copied, setCopied] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Day[];
        if (Array.isArray(parsed) && parsed.length) setDays(parsed);
      } catch {}
    }
  }, [STORAGE_KEY]);

  // Save on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
  }, [days, STORAGE_KEY]);

  const poiById = useMemo(
    () => Object.fromEntries(pois.map((p) => [p.id, p])),
    [pois],
  );

  const used = useMemo(
    () => new Set(days.flatMap((d) => d.pois)),
    [days],
  );

  function addDay() {
    if (days.length >= 7) return;
    setDays((d) => [...d, { id: d.length + 1, pois: [] }]);
    setActive(days.length + 1);
  }

  function removeDay(id: number) {
    if (days.length === 1) return;
    setDays((d) =>
      d.filter((day) => day.id !== id).map((day, i) => ({ ...day, id: i + 1 })),
    );
    setActive(1);
  }

  function togglePoi(poiId: string) {
    setDays((d) =>
      d.map((day) =>
        day.id === active
          ? {
              ...day,
              pois: day.pois.includes(poiId)
                ? day.pois.filter((p) => p !== poiId)
                : [...day.pois, poiId],
            }
          : day,
      ),
    );
  }

  function clearAll() {
    setDays([{ id: 1, pois: [] }]);
    setActive(1);
  }

  function shareLink() {
    const data = encodeURIComponent(JSON.stringify(days));
    const url = `${window.location.origin}/itinerary?city=${citySlug}&plan=${data}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const totalStops = days.reduce((sum, d) => sum + d.pois.length, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Day tabs / plan */}
      <div className="lg:col-span-5">
        <div className="sticky top-32 rounded-sm border border-ink/10 bg-cream p-7">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                Your {cityName} plan
              </div>
              <div className="mt-1 font-serif text-2xl tracking-tight">
                {days.length}-day · {totalStops} stops
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={shareLink}
                title="Copy share link"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 transition hover:border-ink hover:bg-ink hover:text-cream"
              >
                <Share2 size={14} />
              </button>
              <button
                onClick={clearAll}
                title="Clear all"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 transition hover:border-protea-500 hover:bg-protea-500 hover:text-cream"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {copied && (
            <div className="mt-3 rounded-md border border-fynbos-500/30 bg-fynbos-500/10 px-3 py-2 text-xs text-fynbos-500">
              Share link copied to clipboard
            </div>
          )}

          {/* Day rail */}
          <div className="mt-6 flex flex-wrap gap-2">
            {days.map((d) => (
              <button
                key={d.id}
                onClick={() => setActive(d.id)}
                className={clsx(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition",
                  active === d.id
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/20 hover:border-ink",
                )}
              >
                <Calendar size={12} />
                Day {d.id}
                <span className="rounded-full bg-cream/15 px-1.5 text-[10px]">
                  {d.pois.length}
                </span>
              </button>
            ))}
            {days.length < 7 && (
              <button
                onClick={addDay}
                className="flex items-center gap-1.5 rounded-full border border-dashed border-ink/30 px-3 py-1.5 text-sm text-ink/60 transition hover:border-ink hover:text-ink"
              >
                <Plus size={12} />
                Add day
              </button>
            )}
          </div>

          {/* Active day list */}
          <div className="mt-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              Day {active} stops
            </div>
            {days.find((d) => d.id === active)?.pois.length === 0 ? (
              <div className="mt-4 rounded-md border border-dashed border-ink/15 px-4 py-8 text-center text-sm text-ink/50">
                Tap any spot on the right to add it to Day {active}.
              </div>
            ) : (
              <ol className="mt-4 space-y-2">
                {days
                  .find((d) => d.id === active)!
                  .pois.map((id, i) => {
                    const p = poiById[id];
                    if (!p) return null;
                    return (
                      <li
                        key={id}
                        className="flex items-start justify-between gap-3 rounded-md border border-ink/10 bg-white p-3 text-sm"
                      >
                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
                            Stop {i + 1} · {p.category}
                          </div>
                          <div className="mt-0.5 font-medium">{p.name}</div>
                          {p.duration && (
                            <div className="text-xs text-ink/60">
                              {p.duration}
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => togglePoi(id)}
                          className="text-protea-500 hover:underline"
                          aria-label={`Remove ${p.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </li>
                    );
                  })}
              </ol>
            )}

            {days.length > 1 && (
              <button
                onClick={() => removeDay(active)}
                className="mt-4 text-xs text-ink/50 underline-offset-4 hover:underline"
              >
                Remove Day {active}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* POI catalogue */}
      <div className="lg:col-span-7">
        <div className="grid gap-3 sm:grid-cols-2">
          {pois.map((p) => {
            const inUse = used.has(p.id);
            const inActive = days
              .find((d) => d.id === active)
              ?.pois.includes(p.id);
            return (
              <button
                key={p.id}
                onClick={() => togglePoi(p.id)}
                className={clsx(
                  "group flex items-start gap-3 rounded-sm border bg-cream p-4 text-left transition",
                  inActive
                    ? "border-ink bg-ink text-cream"
                    : inUse
                    ? "border-fynbos-500 bg-fynbos-500/5"
                    : "border-ink/10 hover:border-ink",
                )}
              >
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt=""
                    className="h-16 w-16 flex-shrink-0 rounded-sm object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className={clsx(
                      "font-mono text-[9px] uppercase tracking-[0.22em]",
                      inActive ? "text-cream/60" : "text-ink-mute",
                    )}
                  >
                    {p.category} {p.duration && `· ${p.duration}`}
                  </div>
                  <div className="mt-0.5 font-medium leading-tight">{p.name}</div>
                  <div
                    className={clsx(
                      "mt-1 line-clamp-2 text-xs leading-snug",
                      inActive ? "text-cream/75" : "text-ink/60",
                    )}
                  >
                    {p.blurb}
                  </div>
                </div>
                <div
                  className={clsx(
                    "grid h-7 w-7 flex-shrink-0 place-items-center rounded-full border transition",
                    inActive
                      ? "border-cream bg-cream text-ink"
                      : "border-ink/20 group-hover:border-ink",
                  )}
                >
                  <Plus
                    size={14}
                    className={clsx("transition", inActive && "rotate-45")}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
