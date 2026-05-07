import type { POI } from "@/data/types";

export default function GalleryStrip({ pois }: { pois: POI[] }) {
  // Take the items with images, fallback to all
  const items = pois.filter((p) => p.image).slice(0, 8);

  return (
    <div className="-mx-5 overflow-x-auto sm:-mx-8 lg:-mx-12">
      <div className="flex gap-4 px-5 pb-2 sm:px-8 lg:px-12">
        {items.map((p) => (
          <figure
            key={p.id}
            className="group relative h-[60vh] min-h-[420px] w-[78vw] max-w-[520px] flex-shrink-0 overflow-hidden rounded-sm md:w-[40vw]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image!}
              alt={p.name}
              className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-7 text-cream">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/70">
                {p.category}
              </div>
              <div className="mt-2 font-serif text-2xl tracking-tight">
                {p.name}
              </div>
              <div className="mt-2 max-w-xs text-sm text-cream/80">
                {p.blurb}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
