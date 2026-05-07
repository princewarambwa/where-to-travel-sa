import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Where to Travel SA is written by South Africans, for travellers who want the real version of the country. No AI, no scraped reviews, no algorithmic recommendations.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-edge py-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              About
            </div>
            <h1 className="mt-3 font-serif text-5xl tracking-tightest">
              Why we built this.
            </h1>
          </div>
          <div className="md:col-span-9">
            <p className="font-serif text-3xl leading-snug tracking-tight md:text-4xl md:leading-[1.25]">
              Most travel content about South Africa is written by people who
              have never been here, then optimised for search engines that have
              also never been here. We thought we&rsquo;d try the radical thing &mdash;
              writing it ourselves.
            </p>
            <div className="prose mt-12 max-w-2xl space-y-6 text-base leading-relaxed text-ink/80">
              <p>
                Where to Travel SA is a small team of writers, photographers
                and editors based in Cape Town, Johannesburg, Durban and
                Pretoria. Every guide on this site is written by someone who
                lives in that city &mdash; not visits it, not researches it, lives
                there.
              </p>
              <p>
                We don&rsquo;t use generative AI to write our copy. We don&rsquo;t scrape
                TripAdvisor reviews and reword them. We don&rsquo;t recommend
                anywhere we have not personally been within the last twelve
                months.
              </p>
              <p>
                When we recommend a hotel, restaurant or tour operator, we say
                whether we have an affiliate relationship with them. When we
                think there is a cheaper or better option than the one we earn
                a commission on, we tell you that too. The economics of this
                site are simple: a small affiliate fee on bookings keeps the
                lights on, and that&rsquo;s it. No paywalls, no email gates, no
                pop-up newsletter on the third paragraph.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ink text-cream">
        <div className="container-edge py-24">
          <div className="grid gap-12 md:grid-cols-3">
            <Pillar
              num="01"
              title="Local first"
              body="Every word, every pin, every photograph comes from someone who lives in the city you're reading about."
            />
            <Pillar
              num="02"
              title="Honest about money"
              body="We disclose every affiliate relationship. We tell you when there's a cheaper way. We don't take payment to feature a venue."
            />
            <Pillar
              num="03"
              title="Built to be read, not scraped"
              body="No AI-generated copy. No SEO listicles. Slow journalism for a country that deserves it."
            />
          </div>
        </div>
      </section>

      <section className="container-edge py-24">
        <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
          Frequently asked
        </h2>
        <div className="mt-12 divide-y divide-ink/10">
          {[
            {
              q: "Can I trust your safety scores?",
              a: "Our safety numbers are updated quarterly with input from local editors and verified against government crime statistics. They're imperfect, but they're better than the gut-feel summaries you'll find on most travel blogs.",
            },
            {
              q: "Do you take ad money?",
              a: "No display advertising, ever. We earn a small affiliate fee on bookings made through our partner widgets (Booking.com, Skyscanner, GetYourGuide). That's the entire revenue model.",
            },
            {
              q: "Why no AI?",
              a: "Because South Africa is too specific, too layered, and too easy to get wrong. The country deserves writers who know which neighbourhoods to avoid in winter and which braai spots are actually open on Sundays.",
            },
            {
              q: "How can I contribute?",
              a: "We're always open to guest writers and photographers from the cities we cover. Email hello@where-to-travel.co.za with samples.",
            },
          ].map((f, i) => (
            <details key={i} className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-left font-serif text-xl tracking-tight">
                {f.q}
                <span className="ml-4 text-ink-mute transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-edge py-16 text-center">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
      </section>
    </>
  );
}

function Pillar({
  num,
  title,
  body,
}: {
  num: string;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/50">
        {num}
      </div>
      <h3 className="mt-3 font-serif text-2xl tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-cream/70">{body}</p>
    </div>
  );
}
