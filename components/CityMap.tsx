"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { POI } from "@/data/types";
import clsx from "clsx";

const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false },
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false },
);
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), {
  ssr: false,
});
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), {
  ssr: false,
});

const CATEGORY_LABEL: Record<POI["category"], string> = {
  landmark: "Landmarks",
  beach: "Beaches",
  viewpoint: "Viewpoints",
  food: "Food",
  stay: "Stay",
  neighbourhood: "Neighbourhoods",
  wildlife: "Wildlife",
  wine: "Wine",
  art: "Art",
};

const EMOJI: Record<POI["category"], string> = {
  landmark: "✦",
  beach: "≋",
  viewpoint: "△",
  food: "◉",
  stay: "■",
  neighbourhood: "◇",
  wildlife: "◐",
  wine: "✺",
  art: "✜",
};

export default function CityMap({
  pois,
  center,
  zoom = 11,
}: {
  pois: POI[];
  center: { lat: number; lng: number };
  zoom?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<POI["category"] | "all">("all");
  const [icon, setIcon] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    // Load Leaflet only on client
    import("leaflet").then((L) => {
      // ignore default icon — we use divIcon
      setIcon(() => (cat: POI["category"]) =>
        L.divIcon({
          className: "",
          html: `<div class="pin-marker"><span>${EMOJI[cat]}</span></div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 28],
          popupAnchor: [0, -26],
        }),
      );
      // Inject Leaflet CSS once
      if (!document.querySelector('link[data-leaflet-css]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
          "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        link.setAttribute("data-leaflet-css", "true");
        document.head.appendChild(link);
      }
    });
  }, []);

  const cats = useMemo(() => {
    const set = new Set(pois.map((p) => p.category));
    return Array.from(set);
  }, [pois]);

  const filtered = filter === "all" ? pois : pois.filter((p) => p.category === filter);

  return (
    <div className="overflow-hidden rounded-sm border border-ink/10 bg-cream">
      {/* Filter chips */}
      <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 bg-white/60 px-5 py-3 sm:px-7">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
          Filter
        </span>
        <button
          onClick={() => setFilter("all")}
          className={clsx("chip", filter === "all" && "chip-active")}
        >
          All · {pois.length}
        </button>
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={clsx("chip", filter === c && "chip-active")}
          >
            <span aria-hidden>{EMOJI[c]}</span>
            {CATEGORY_LABEL[c]} · {pois.filter((p) => p.category === c).length}
          </button>
        ))}
      </div>

      <div className="relative h-[600px] w-full">
        {mounted && icon ? (
          <MapContainer
            center={[center.lat, center.lng]}
            zoom={zoom}
            scrollWheelZoom={false}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://www.cartocdn.com/">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            {filtered.map((p) => (
              <Marker key={p.id} position={[p.lat, p.lng]} icon={icon(p.category)}>
                <Popup>
                  <div className="min-w-[220px]">
                    <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
                      {CATEGORY_LABEL[p.category]}
                    </div>
                    <div className="mt-1 font-serif text-lg leading-tight">
                      {p.name}
                    </div>
                    <p className="mt-1.5 text-[13px] leading-snug">{p.blurb}</p>
                    <div className="mt-2 flex gap-3 text-[11px] text-ink-mute">
                      {p.price && <span>{p.price}</span>}
                      {p.duration && <span>{p.duration}</span>}
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        ) : (
          <div className="grid h-full w-full place-items-center bg-sand-100">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-ink-mute">
              Loading map…
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
