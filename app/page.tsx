import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Compass, Map, Sparkles } from "lucide-react";
import { cityList } from "@/data/cities";
import HeroParallax from "@/components/HeroParallax";
import CityCard from "@/components/CityCard";

export default function Home() {
  return (
    <>
      <HeroParallax />

      {/* Editorial credo strip */}
      <section className="border-y border-ink/10 bg-cream">
        <div className="container-edge grid gap-10 py-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="eyebrow">A note from the editors</div>
            <p className="mt-3 font-serif text-3xl leading-snug tracking-tight md:text-4xl">
              South Africa is too good to be told by an algorithm. So we asked
              the people who actually live here — surfers, sommeliers, taxi
              drivers, market traders — for the version of their city they
              would tell a friend.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <div className="rule mb-6" />
            <p className="text-sm leading-relaxed text-ink/70">
              Every guide is written, photographed and fact-checked by a human
              who calls that city home. We carry no AI-generated text and run
              no algorithmic recommendations.{" "}
              <Link href="/about" className="underline-offset-4 hover:underline">
                How we work →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="container-edge py-24 md:py-32">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div className="reveal">
            <div className="eyebrow">Four cities · One country</div>
            <h2 className="display-2 mt-3">Pick a place to begin</h2>
          </div>
          <Link href="/itinerary" className="hidden btn-secondary md:inline-flex">
            Build a trip
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {cityList.map((c, i) => (
            <CityCard key={c.slug} city={c} priority={i < 2} />
          ))}
        </div>
      </section>

      {/* Tools strip */}
      <section className="border-y border-ink/10 bg-ink text-cream">
        <div className="container-edge grid gap-12 py-24 md:grid-cols-3">
          <ToolBlock
            icon={<Map size={20} />}
            title="Interactive maps"
            body="Every city pin is hand-placed by an editor with a story attached."
          />
          <ToolBlock
            icon={<Compass size={20} />}
            title="Local-built itineraries"
            body="Drag-and-drop a 3, 5 or 7-day plan from our library of vetted experiences."
            href="/itinerary"
            cta="Try the builder"
          />
          <ToolBlock
            icon={<Sparkles size={20} />}
            title="No-fluff booking"
            body="Affiliate-honest hotel and flight comparison. We tell you when there's a cheaper way."
          />
        </div>
      </section>

      {/* Editorial features */}
      <FeatureList />

      {/* Signature parallax */}
      <ParallaxStrip
        image="https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=2400&q=80&auto=format&fit=crop"
        kicker="Editorial · Cape Town"
        headline="The Atlantic is colder than you think. Bring a jersey."
        href="/cape-town"
      />

      {/* Newsletter cap */}
      <section className="container-edge py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow">The Dispatch</div>
          <h2 className="display-2 mt-4">
            One email a month, written by someone you&rsquo;d want to travel with.
          </h2>
          <form className="mx-auto mt-10 flex max-w-lg gap-2">
            <input
              type="email"
              placeholder="your@email.co.za"
              className="flex-1 rounded-full border border-ink/20 bg-transparent px-5 py-3.5 text-sm focus:border-ink focus:outline-none"
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
          <p className="mt-3 text-xs text-ink/50">
            No tracking. Unsubscribe in one click.
          </p>
        </div>
      </section>
    </>
  );
}

function ToolBlock({
  icon,
  title,
  body,
  href,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="reveal">
      <div className="grid h-10 w-10 place-items-center rounded-full border border-cream/20">
        {icon}
      </div>
      <h3 className="mt-6 font-serif text-2xl tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-cream/70">{body}</p>
      {href && cta && (
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm text-cream underline underline-offset-4"
        >
          {cta}
          <ArrowUpRight size={14} />
        </Link>
      )}
    </div>
  );
}

function FeatureList() {
  const features = [
    {
      kicker: "Cape Town · 9 min read",
      title:
        "Cape Town for Locals: What to pack, what to expect, and what nobody warns you about",
      image:
        "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1200&q=80",
    },
    {
      kicker: "Durban · 7 min read",
      title:
        "The bunny chow tells you everything you need to know about Durban",
      image:
        "https://images.unsplash.com/photo-1604908554005-ea1f1d4b8c6f?w=1200&q=80",
    },
    {
      kicker: "Johannesburg · 10 min read",
      title:
        "Joburg in three days, by someone who actually loves it",
      image:
        "https://images.unsplash.com/photo-1577462281852-279cba1cdb13?w=1200&q=80",
    },
  ];

  return (
    <section className="container-edge py-28">
      <div className="mb-12 reveal">
        <div className="eyebrow">From the field</div>
        <h2 className="display-2 mt-3">Long reads from local writers</h2>
      </div>
      <div className="grid gap-10 md:grid-cols-3">
        {features.map((f, i) => (
          <article key={i} className="group reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={f.image}
                alt=""
                className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="mt-5 eyebrow">{f.kicker}</div>
            <h3 className="mt-3 font-serif text-2xl leading-snug tracking-tight transition group-hover:text-atlantic-600">
              {f.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function ParallaxStrip({
  image,
  kicker,
  headline,
  href,
}: {
  image: string;
  kicker: string;
  headline: string;
  href: string;
}) {
  return (
    <section
      className="parallax-bg relative h-[68vh] min-h-[420px]"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/30 to-transparent" />
      <div className="container-edge relative flex h-full flex-col justify-end pb-20 text-cream">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/70">
          {kicker}
        </div>
        <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">
          {headline}
        </h2>
        <Link
          href={href}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm transition hover:bg-cream hover:text-ink"
        >
          Read the guide <ArrowUpRight size={14} />
        </Link>
      </div>
    </section>
  );
}
