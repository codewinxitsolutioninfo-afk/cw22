"use client";
import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export type Fact = { value: number; suffix?: string; label: string; note: string; color: string };

/** Odometer-style rolling digits. */
function Odometer({ value, start }: { value: number; start: boolean }) {
  const reduce = useReducedMotion();
  const digits = String(value).split("");
  return (
    <span className="inline-flex overflow-hidden" aria-hidden>
      {digits.map((d, i) => (
        <span key={i} className="relative inline-block h-[1em] w-[0.62em] overflow-hidden leading-none">
          <span
            className="absolute inset-x-0 top-0 flex flex-col transition-transform ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ transform: `translateY(${start || reduce ? -Number(d) * 10 : 0}%)`, transitionDuration: reduce ? "0ms" : `${1400 + i * 250}ms` }}
          >
            {Array.from({ length: 10 }, (_, n) => <span key={n} className="h-[1em] text-center">{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Decorative ring that draws itself when the strip scrolls into view. */
function Ring({ pct, color, start }: { pct: number; color: string; start: boolean }) {
  const C = 2 * Math.PI * 22;
  return (
    <svg viewBox="0 0 52 52" className="h-14 w-14 -rotate-90" aria-hidden>
      <circle cx="26" cy="26" r="22" fill="none" stroke="currentColor" strokeOpacity=".1" strokeWidth="5" />
      <circle cx="26" cy="26" r="22" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
        strokeDasharray={C} strokeDashoffset={start ? C * (1 - pct) : C} style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)" }} />
    </svg>
  );
}

/**
 * Hospital facts, all counted from the site's own data (src/data). No patient numbers,
 * success rates or rankings (not permitted under the NMC advertising guidelines).
 */
export function FactsStrip({ facts }: { facts: Fact[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const go = inView;

  return (
    <section aria-label="Hospital at a glance" className="relative z-10 -mt-1 bg-night pb-16 text-white">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] lg:grid-cols-5">
          {facts.map((f, i) => (
            <li key={f.label} className={`group relative flex flex-col justify-between gap-6 p-6 sm:p-7 ${i > 0 ? "lg:border-l" : ""} ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} border-white/10 ${i === facts.length - 1 && facts.length % 2 ? "col-span-2 lg:col-span-1" : ""}`}>
              <div className="flex items-start justify-between">
                <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl" style={{ color: f.color }}>
                  <span className="sr-only">{f.value}{f.suffix}</span>
                  <Odometer value={f.value} start={go} />{f.suffix && <span aria-hidden>{f.suffix}</span>}
                </p>
                <Ring pct={1} color={f.color} start={go} />
              </div>
              <div>
                <p className="font-bold">{f.label}</p>
                <p className="mt-1 text-sm leading-snug text-white/55">{f.note}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-white/35">Figures describe what the hospital offers. They are not patient numbers or outcome claims.</p>
      </div>
    </section>
  );
}
