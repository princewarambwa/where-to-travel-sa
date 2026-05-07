import Link from "next/link";
import { Compass, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-32 bg-ink text-cream">
      <div className="container-edge py-20">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-ink">
                <Compass size={16} strokeWidth={1.5} />
              </span>
              <div className="leading-tight">
                <div className="font-serif text-2xl">Where to Travel</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/60">
                  South Africa
                </div>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/70">
              Honest, local travel guides to South Africa&rsquo;s great cities.
              Built by people who live here, for travellers who want the real
              version of the country &mdash; not the postcard.
            </p>
            <form className="mt-8 flex max-w-md gap-2">
              <input
                type="email"
                placeholder="your@email.co.za"
                className="flex-1 rounded-full border border-cream/20 bg-transparent px-5 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-cream focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink transition hover:bg-sand-200"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/40">
              The dispatch · monthly · no fluff
            </p>
          </div>

          <FooterCol
            title="Cities"
            links={[
              { name: "Cape Town", href: "/cape-town" },
              { name: "Durban", href: "/durban" },
              { name: "Johannesburg", href: "/johannesburg" },
              { name: "Pretoria", href: "/pretoria" },
            ]}
          />
          <FooterCol
            title="Tools"
            links={[
              { name: "Itinerary builder", href: "/itinerary" },
              { name: "Booking partners", href: "/partner-hub" },
              { name: "Trip planner", href: "/itinerary" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { name: "About", href: "/about" },
              { name: "Partner Hub", href: "/partner-hub" },
              { name: "Contact", href: "mailto:hello@where-to-travel.co.za" },
            ]}
          />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-cream/10 pt-8 text-xs text-cream/50 md:flex-row md:items-center">
          <div>&copy; {new Date().getFullYear()} Where to Travel SA. Made in Cape Town.</div>
          <div className="flex items-center gap-5">
            <a aria-label="Instagram" className="hover:text-cream" href="#"><Instagram size={16} /></a>
            <a aria-label="Twitter" className="hover:text-cream" href="#"><Twitter size={16} /></a>
            <a aria-label="YouTube" className="hover:text-cream" href="#"><Youtube size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { name: string; href: string }[];
}) {
  return (
    <div className="md:col-span-2">
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/40">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.name}>
            <Link href={l.href} className="text-sm text-cream/80 transition hover:text-cream">
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
