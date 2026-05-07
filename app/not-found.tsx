import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-edge flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-mute">
        404 · we got lost too
      </div>
      <h1 className="mt-4 display-1">
        Wrong turn.
      </h1>
      <p className="lead mt-6 max-w-xl">
        We can&rsquo;t find that page &mdash; but you&rsquo;re three minutes from a sunset
        and four cities of guides. Pick one.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/cape-town" className="btn-primary">Cape Town</Link>
        <Link href="/durban" className="btn-secondary">Durban</Link>
        <Link href="/johannesburg" className="btn-secondary">Joburg</Link>
        <Link href="/pretoria" className="btn-secondary">Pretoria</Link>
      </div>
    </section>
  );
}
