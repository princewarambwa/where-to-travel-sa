import type { Metadata } from "next";
import { ArrowUpRight, Building2, Compass, Newspaper } from "lucide-react";

export const metadata: Metadata = {
  title: "Partner Hub",
  description:
    "Tourism boards, hotels and operators — partner with the country's most trusted local-first travel platform.",
};

export default function PartnerHub() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream">
        <div className="container-edge grid gap-12 py-32 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              Partner Hub
            </div>
            <h1 className="mt-3 display-2">
              Reach travellers <em className="font-light">looking for the real version</em> of South Africa.
            </h1>
            <p className="lead mt-7 max-w-xl">
              Where to Travel SA is the country&rsquo;s most trusted local-first
              travel platform. We work with tourism boards, boutique hotels and
              independent operators on transparent, editorial partnerships.
            </p>
            <a href="mailto:partners@where-to-travel.co.za" className="btn-primary mt-9">
              Contact partnerships <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-sm border border-ink/10 bg-white p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                By the numbers · Q1 2026
              </div>
              <div className="mt-6 grid grid-cols-2 gap-6">
                <Stat n="180k" label="Monthly visitors" />
                <Stat n="42%" label="International travellers" />
                <Stat n="6:24" label="Avg session" sub="minutes" />
                <Stat n="4.8" label="Reader trust score" sub="out of 5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-edge py-24">
        <div className="grid gap-12 md:grid-cols-3">
          <Card
            icon={<Building2 size={20} />}
            title="Tourism boards"
            body="Co-create destination guides, neighbourhood spotlights and seasonal photography commissions. We retain editorial independence."
          />
          <Card
            icon={<Compass size={20} />}
            title="Hotels & lodges"
            body="Booking.com affiliate inclusion, sponsored neighbourhood stays, and editorial reviews. No pay-for-coverage."
          />
          <Card
            icon={<Newspaper size={20} />}
            title="Operators & restaurants"
            body="Verified-listing program with our editors. We only feature places we've personally tested in the last 12 months."
          />
        </div>
      </section>

      <section className="border-t border-ink/10 bg-ink text-cream">
        <div className="container-edge py-24">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <h2 className="font-serif text-4xl tracking-tight md:text-5xl">
                What we won&rsquo;t do
              </h2>
              <ul className="mt-8 space-y-4 text-sm leading-relaxed text-cream/80">
                <li>· Take payment to write a positive review.</li>
                <li>· Publish AI-generated or sponsored-disguised content.</li>
                <li>· Sell email addresses or visitor data.</li>
                <li>· Display banner advertising on the site.</li>
              </ul>
            </div>
            <div className="md:col-span-5">
              <a
                href="mailto:partners@where-to-travel.co.za"
                className="block rounded-sm border border-cream/20 p-8 transition hover:border-cream"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/50">
                  Get in touch
                </div>
                <div className="mt-3 font-serif text-2xl tracking-tight">
                  partners@where-to-travel.co.za
                </div>
                <div className="mt-2 text-sm text-cream/60">
                  We respond within 48 hours.
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ n, label, sub }: { n: string; label: string; sub?: string }) {
  return (
    <div>
      <div className="font-serif text-4xl tracking-tightest">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-ink-mute">
        {label}
      </div>
      {sub && <div className="text-[10px] text-ink-mute/70">{sub}</div>}
    </div>
  );
}

function Card({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-sm border border-ink/10 bg-white p-8">
      <div className="grid h-10 w-10 place-items-center rounded-full bg-ink text-cream">
        {icon}
      </div>
      <h3 className="mt-6 font-serif text-2xl tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{body}</p>
    </div>
  );
}
