"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Facility } from "@/data/types";
import { Icon } from "@/components/site/Icon";

const TONES = [
  "from-green to-[#155c30]",
  "from-purple to-[#3d1a66]",
  "from-teal to-[#0a5552]",
  "from-[#e07a12] to-[#8a4300]",
  "from-navy-700 to-night",
  "from-magenta to-[#6d1b45]",
];

/**
 * Facilities as sliding panels: one panel opens at a time and the next slides open every few seconds
 * (paused on hover or focus). Works as a horizontal accordion on desktop and a vertical one on phones.
 */
export function FacilitiesPanels({ facilities }: { facilities: Facility[] }) {
  const items = facilities.filter((f) => f.verified);
  const pending = facilities.filter((f) => !f.verified);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 4800);
    return () => clearInterval(id);
  }, [paused, items.length]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <ul className="flex flex-col gap-2 lg:h-[460px] lg:flex-row">
        {items.map((f, i) => {
          const on = i === active;
          return (
            <li key={f.id}
              className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br text-white transition-[flex-grow,height] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${TONES[i % TONES.length]} ${on ? "h-72 lg:h-auto lg:flex-[5]" : "h-[68px] lg:h-auto lg:flex-[1]"}`}>
              <button type="button" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} aria-expanded={on} className="absolute inset-0 z-10 text-left" aria-label={f.name} />
              <div aria-hidden className="dot-grid-light absolute inset-0 opacity-40" />
              <Icon name={f.icon} className={`absolute -right-8 -bottom-8 h-56 w-56 text-white/10 transition duration-1000 ${on ? "scale-100 rotate-0" : "scale-75 rotate-12"}`} />

              {/* collapsed label */}
              <div className={`absolute inset-0 flex items-center gap-3 px-5 transition-opacity duration-300 lg:flex-col lg:justify-end lg:px-0 lg:pb-7 ${on ? "opacity-0" : "opacity-100"}`}>
                <Icon name={f.icon} className="h-6 w-6 shrink-0 text-white/80" />
                <span className="font-display text-base font-bold whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180">{f.name}</span>
              </div>

              {/* open content */}
              <div className={`relative flex h-full flex-col justify-end p-7 transition-all duration-500 sm:p-9 ${on ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-6 opacity-0"}`}>
                <span className="font-display text-sm font-bold text-white/60">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                <h3 className="mt-2 max-w-md font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{f.name}</h3>
                <p className="mt-3 max-w-md text-white/80 sm:text-lg">{f.description}</p>
                {on && !paused && <span aria-hidden key={`bar-${active}`} className="vh-progress mt-6 block h-0.5 w-40 origin-left rounded-full bg-white/70" />}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {pending.length > 0 ? (
          <p className="text-sm text-amber-800"><span className="font-bold">Being confirmed with the hospital:</span> {pending.map((f) => f.name).join(" · ")}</p>
        ) : <span />}
        <Link href="/facilities" className="group inline-flex items-center gap-1.5 font-bold text-navy">
          <span className="border-b-2 border-teal/40 pb-0.5 transition group-hover:border-teal">See every facility</span>
          <ArrowUpRight className="h-4 w-4 text-teal transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
