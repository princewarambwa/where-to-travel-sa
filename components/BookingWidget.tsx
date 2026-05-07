"use client";

import { useState } from "react";
import { Calendar, Plane, Search, Users } from "lucide-react";
import clsx from "clsx";

export default function BookingWidget({ city }: { city: string }) {
  const [tab, setTab] = useState<"stay" | "flights" | "tours">("stay");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [origin, setOrigin] = useState("Johannesburg");

  // Affiliate link templates
  const stayUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(
    city,
  )}&checkin=${checkIn}&checkout=${checkOut}&group_adults=${guests}`;

  const flightUrl = `https://www.skyscanner.net/transport/flights/${
    origin.slice(0, 3).toUpperCase()
  }/${cityCode(city)}/`;

  const tourUrl = `https://www.getyourguide.com/s/?q=${encodeURIComponent(city)}`;

  return (
    <div className="overflow-hidden rounded-sm border border-ink/10 bg-white shadow-[0_30px_80px_-30px_rgba(14,26,35,0.18)]">
      {/* Tabs */}
      <div className="flex border-b border-ink/10">
        {[
          { id: "stay", label: "Stay", icon: <Calendar size={14} /> },
          { id: "flights", label: "Flights", icon: <Plane size={14} /> },
          { id: "tours", label: "Tours", icon: <Search size={14} /> },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={clsx(
              "flex flex-1 items-center justify-center gap-2 py-4 text-sm font-medium transition",
              tab === t.id
                ? "border-b-2 border-ink text-ink"
                : "text-ink/60 hover:text-ink",
            )}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-7">
        {tab === "stay" && (
          <form
            action={stayUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="grid gap-4 md:grid-cols-12"
          >
            <Field label="Destination" cols={4}>
              <div className="flex h-12 items-center px-3 font-serif text-lg">
                {city}
              </div>
            </Field>
            <Field label="Check-in" cols={3}>
              <input
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="h-12 w-full bg-transparent px-3 text-sm focus:outline-none"
              />
            </Field>
            <Field label="Check-out" cols={3}>
              <input
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="h-12 w-full bg-transparent px-3 text-sm focus:outline-none"
              />
            </Field>
            <Field label="Guests" cols={2}>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="h-12 w-full bg-transparent px-3 text-sm focus:outline-none"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </Field>
            <button
              type="submit"
              className="btn-primary col-span-full mt-2 w-full justify-center !py-4"
            >
              Search hotels in {city}
            </button>
            <p className="col-span-full text-center text-xs text-ink/50">
              via Booking.com · affiliate partner
            </p>
          </form>
        )}

        {tab === "flights" && (
          <form
            action={flightUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="grid gap-4 md:grid-cols-12"
          >
            <Field label="Flying from" cols={6}>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="h-12 w-full bg-transparent px-3 text-sm focus:outline-none"
              >
                {["Johannesburg", "Cape Town", "Durban", "London", "New York", "Sydney", "Dubai"].map(
                  (c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ),
                )}
              </select>
            </Field>
            <Field label="Flying to" cols={6}>
              <div className="flex h-12 items-center px-3 font-serif text-lg">
                {city}
              </div>
            </Field>
            <button
              type="submit"
              className="btn-primary col-span-full mt-2 w-full justify-center !py-4"
            >
              Compare flights to {city}
            </button>
            <p className="col-span-full text-center text-xs text-ink/50">
              via Skyscanner · affiliate partner
            </p>
          </form>
        )}

        {tab === "tours" && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-ink/70">
              We hand-pick our partner tours from operators we&rsquo;ve used or
              know personally. No spammy listings, no scraped reviews.
            </p>
            <a
              href={tourUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-primary w-full justify-center !py-4"
            >
              <Users size={14} /> Browse curated tours in {city}
            </a>
            <p className="text-center text-xs text-ink/50">
              via GetYourGuide · affiliate partner
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  cols,
  children,
}: {
  label: string;
  cols: number;
  children: React.ReactNode;
}) {
  return (
    <label
      className={clsx(
        "rounded-sm border border-ink/15 transition focus-within:border-ink",
        `md:col-span-${cols}`,
      )}
      style={{ gridColumn: `span ${cols} / span ${cols}` }}
    >
      <div className="px-3 pt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
        {label}
      </div>
      {children}
    </label>
  );
}

function cityCode(name: string) {
  const m: Record<string, string> = {
    "Cape Town": "CPT",
    Durban: "DUR",
    Johannesburg: "JNB",
    Pretoria: "JNB", // Pretoria uses OR Tambo
  };
  return m[name] || "JNB";
}
