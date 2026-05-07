"use client";

import { useEffect, useRef, useState } from "react";

export default function SafetyMeter({
  label,
  value,
  delay = 0,
}: {
  label: string;
  value: number;
  delay?: number;
}) {
  const [w, setW] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setW(value), delay);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value, delay]);

  const tint =
    value >= 70
      ? "bg-fynbos-500"
      : value >= 50
      ? "bg-sand-400"
      : "bg-protea-500";

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
          {label}
        </div>
        <div className="font-serif text-4xl tracking-tight">
          {Math.round((w / 100) * value) || 0}
          <span className="text-base text-ink-mute">/100</span>
        </div>
      </div>
      <div className="mt-3 h-1 w-full rounded-full bg-ink/10">
        <div
          className={`h-1 rounded-full ${tint} transition-all duration-1500 ease-out`}
          style={{ width: `${w}%`, transitionDuration: "1500ms" }}
        />
      </div>
    </div>
  );
}
