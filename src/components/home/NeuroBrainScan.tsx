"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/site/Icon";
import type { MapService } from "./BodyMap";

/**
 * Paediatric neurology as a "brain scan": a 3D anatomical brain (BodyParts3D, CC BY-SA) in the centre,
 * conditions listed on both sides. The highlighted condition moves on by itself until someone picks one.
 */
export function NeuroBrainScan({ services }: { services: MapService[] }) {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!auto || reduce || services.length < 2) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % services.length), 4200);
    return () => clearInterval(id);
  }, [auto, reduce, services.length]);
  if (!services.length) return null;
  const cur = services[idx];
  const half = Math.ceil(services.length / 2);
  const cols = [services.slice(0, half), services.slice(half)];
  const pick = (i: number) => { setIdx(i); setAuto(false); };

  const item = (s: MapService, i: number, side: "l" | "r") => {
    const on = i === idx;
    return (
      <li key={s.slug}>
        <button type="button" onClick={() => pick(i)} onMouseEnter={() => pick(i)} aria-pressed={on}
          className={`group relative flex w-full items-center gap-3 py-3 transition-colors ${side === "l" ? "lg:flex-row-reverse lg:text-right" : ""} ${on ? "text-white" : "text-white/50 hover:text-white/85"}`}>
          <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${on ? "bg-[#ff3b5c] text-white shadow-[0_0_24px_rgba(255,59,92,0.7)]" : "bg-white/5 text-[#8fc4ff] ring-1 ring-white/15"}`}>
            <Icon name={s.icon} className="h-4 w-4" />
          </span>
          <span className="font-display text-[15px] font-bold sm:text-base">{s.name.replace(" (Electroencephalography)", "")}</span>
          {/* connector line toward the brain */}
          <span aria-hidden className={`hidden h-px flex-1 lg:block ${side === "l" ? "bg-gradient-to-l" : "bg-gradient-to-r"} ${on ? "from-[#ff3b5c] to-transparent" : "from-white/15 to-transparent"}`} />
        </button>
      </li>
    );
  };

  return (
    <div>
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_minmax(0,1.25fr)_1fr]">
        <ul className="order-2 lg:order-1">{cols[0].map((s, i) => item(s, i, "l"))}</ul>

        <div className="relative order-1 mx-auto aspect-square w-full max-w-[560px] lg:order-2">
          <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(47,123,255,0.35),transparent_65%)] blur-2xl" />
          <div aria-hidden className="vh-orbit absolute inset-[4%] rounded-full border border-dashed border-[#8fc4ff]/20" />
          <div aria-hidden className="absolute inset-[14%] rounded-full border border-[#8fc4ff]/10" />
          <div className={`absolute inset-[6%] ${reduce ? "" : "vh-float"}`}>
            <Image src="/images/3d/brain-side.webp" alt="3D anatomical illustration of the human brain" fill sizes="560px" className="object-contain drop-shadow-[0_30px_60px_rgba(47,123,255,0.35)]" />
          </div>
          {!reduce && <div aria-hidden className="vh-scan pointer-events-none absolute inset-x-[10%] h-px bg-gradient-to-r from-transparent via-[#ff6b7f] to-transparent shadow-[0_0_18px_4px_rgba(255,59,92,0.45)]" />}
          <p className="absolute right-0 bottom-0 text-[10px] text-white/35">3D anatomical illustration · BodyParts3D (CC BY-SA)</p>
        </div>

        <ul className="order-3">{cols[1].map((s, i) => item(s, i + half, "r"))}</ul>
      </div>

      {/* Detail line: no box, just a glowing rule */}
      <div className="relative mx-auto mt-10 max-w-3xl border-t border-white/10 pt-8 text-center" aria-live="polite">
        <span aria-hidden className="absolute -top-px left-1/2 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#ff3b5c] to-transparent" />
        <AnimatePresence mode="wait">
          <motion.div key={cur.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{cur.name}</h3>
            <p className="mx-auto mt-3 max-w-2xl text-white/70">{cur.summary}</p>
            {cur.whenToSee.length > 0 && (
              <p className="mx-auto mt-4 max-w-2xl text-sm text-[#8fc4ff]">
                <span className="font-bold text-white/80">When to see a doctor: </span>{cur.whenToSee.slice(0, 3).join(" · ")}
              </p>
            )}
            <Link href={`/services/${cur.slug}`} className="group mt-6 inline-flex items-center gap-2 font-bold text-white">
              <span className="border-b-2 border-[#ff3b5c]/60 pb-0.5 transition group-hover:border-[#ff3b5c]">Learn more</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
