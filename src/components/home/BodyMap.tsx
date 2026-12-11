"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MousePointerClick } from "lucide-react";
import { Icon } from "@/components/site/Icon";

export type MapService = { slug: string; name: string; summary: string; icon: string; whenToSee: string[] };

/** Where each orthopedic service sits on the figure (viewBox 0 0 200 420). */
const SPOTS: Record<string, { x: number; y: number; area: string }> = {
  "sports-medicine": { x: 62, y: 92, area: "Shoulder" },
  "spine-disorders": { x: 100, y: 150, area: "Spine" },
  "joint-replacement": { x: 80, y: 214, area: "Hip" },
  "accident-fracture-treatment": { x: 150, y: 200, area: "Wrist & forearm" },
  "arthritis-treatment": { x: 46, y: 238, area: "Hand joints" },
  "arthroscopic-knee-surgery": { x: 120, y: 300, area: "Knee" },
};

const bone = "fill-none stroke-white/70";

function Skeleton() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* skull */}
      <ellipse cx="100" cy="34" rx="20" ry="23" className={bone} strokeWidth="3" />
      <path d="M90 52 q10 8 20 0" className={bone} strokeWidth="2.5" />
      {/* spine */}
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x="96" y={66 + i * 11} width="8" height="7" rx="2.5" className="fill-white/60" />)}
      {/* clavicles + ribs */}
      <path d="M100 76 L64 84 M100 76 L136 84" className={bone} strokeWidth="3" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M100 ${92 + i * 12} q-${30 - i * 2} 2 -${32 - i * 3} ${14 - i}`} className={bone} strokeWidth="2" />)}
      {[0, 1, 2, 3, 4].map((i) => <path key={`r${i}`} d={`M100 ${92 + i * 12} q${30 - i * 2} 2 ${32 - i * 3} ${14 - i}`} className={bone} strokeWidth="2" />)}
      {/* pelvis */}
      <path d="M100 200 q-28 -10 -32 10 q4 16 22 14 q10 -2 10 -10 q0 8 10 10 q18 2 22 -14 q-4 -20 -32 -10z" className={bone} strokeWidth="2.5" />
      {/* arms */}
      <path d="M62 86 L54 156 M138 86 L146 156" className={bone} strokeWidth="4" />
      <path d="M54 160 L46 226 M146 160 L152 226" className={bone} strokeWidth="3.5" />
      <path d="M44 232 l-4 18 M47 233 l0 20 M50 232 l4 18 M150 232 l-4 18 M153 233 l0 20 M156 232 l4 18" className={bone} strokeWidth="2" />
      {/* legs */}
      <path d="M84 222 L80 292 M116 222 L120 292" className={bone} strokeWidth="5" />
      <circle cx="80" cy="298" r="5" className={bone} strokeWidth="2.5" />
      <circle cx="120" cy="298" r="5" className={bone} strokeWidth="2.5" />
      <path d="M80 306 L82 378 M120 306 L118 378" className={bone} strokeWidth="4.5" />
      <path d="M82 384 l-14 10 h18z M118 384 l14 10 h-18z" className={bone} strokeWidth="2.5" />
    </g>
  );
}

/** Interactive skeleton: each glowing joint opens the matching orthopedic service. */
export function BodyMap({ services }: { services: MapService[] }) {
  const items = services.filter((s) => SPOTS[s.slug]);
  const [active, setActive] = useState(items[0]?.slug);
  const [touched, setTouched] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (touched || reduce || items.length < 2) return;
    const t = setInterval(() => setActive((cur) => items[(items.findIndex((x) => x.slug === cur) + 1) % items.length].slug), 3800);
    return () => clearInterval(t);
  }, [touched, reduce, items]);
  const pick = (slug: string) => { setTouched(true); setActive(slug); };
  const cur = items.find((s) => s.slug === active) ?? items[0];
  if (!cur) return null;
  const spot = SPOTS[cur.slug];

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      {/* Figure */}
      <div className="vh-scale-in relative overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_30%,#123a5f,#061528_70%)] p-6">
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-60" />
        <p className="relative flex items-center gap-2 text-xs font-semibold tracking-wider text-white/60 uppercase"><MousePointerClick className="h-4 w-4" aria-hidden /> Tap a glowing point</p>
        <svg viewBox="0 0 200 420" className="relative mx-auto h-[400px] w-auto max-w-full sm:h-[460px]" role="group" aria-label="Body map of orthopedic services">
          <defs>
            <radialGradient id="glow"><stop offset="0" stopColor="#7ee08f" stopOpacity=".9" /><stop offset="1" stopColor="#7ee08f" stopOpacity="0" /></radialGradient>
          </defs>
          <Skeleton />
          <motion.circle cx={spot.x} cy={spot.y} r="26" fill="url(#glow)" animate={{ cx: spot.x, cy: spot.y }} transition={{ type: "spring", stiffness: 120, damping: 18 }} />
          {items.map((s) => {
            const p = SPOTS[s.slug];
            const on = s.slug === cur.slug;
            return (
              <g key={s.slug} role="button" tabIndex={0} aria-label={`${p.area}: ${s.name}`} aria-pressed={on}
                onClick={() => pick(s.slug)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(s.slug); } }}
                className="cursor-pointer outline-none [&:focus-visible>circle:last-child]:stroke-white">
                <circle cx={p.x} cy={p.y} r="12" className="fill-transparent" />
                {!reduce && <circle cx={p.x} cy={p.y} r="5" className="vh-ping-soft fill-green/60" style={{ transformOrigin: `${p.x}px ${p.y}px`, ["--d" as string]: `${(p.y % 7) * 0.2}s` }} />}
                <circle cx={p.x} cy={p.y} r={on ? 6.5 : 4.5} className={`transition-all ${on ? "fill-saffron" : "fill-green"}`} stroke="white" strokeWidth={on ? 2 : 1} />
              </g>
            );
          })}
        </svg>
        <p className="relative text-center font-display text-sm font-bold tracking-wide text-white/80">{spot.area}</p>
      </div>

      {/* Detail */}
      <div className="flex flex-col">
        <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-[2rem] bg-white p-7 shadow-[0_30px_60px_-35px_rgba(11,36,66,0.45)] ring-1 ring-navy/8 sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div key={cur.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green"><Icon name={cur.icon} className="h-7 w-7" /></span>
                <span className="rounded-full bg-saffron-50 px-3 py-1 text-xs font-bold tracking-wider text-[#b35f00] uppercase">{spot.area}</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-navy">{cur.name}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{cur.summary}</p>
              {cur.whenToSee.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-bold tracking-wider text-navy/60 uppercase">Consider seeing a doctor if</p>
                  <ul className="mt-2 space-y-1.5">
                    {cur.whenToSee.slice(0, 3).map((w) => <li key={w} className="flex gap-2 text-[15px] text-ink/80"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" aria-hidden />{w}</li>)}
                  </ul>
                </div>
              )}
              <Link href={`/services/${cur.slug}`} className="group mt-7 inline-flex items-center gap-2 font-bold text-green hover:text-navy">
                Read about {cur.name.toLowerCase()} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Orthopedic services">
          {items.map((s) => (
            <li key={s.slug}>
              <button type="button" onClick={() => pick(s.slug)} aria-pressed={s.slug === cur.slug}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${s.slug === cur.slug ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/10 hover:ring-green"}`}>
                {s.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
