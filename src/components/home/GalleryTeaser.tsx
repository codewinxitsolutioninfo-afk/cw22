"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { GalleryItem } from "@/data/types";

/**
 * The centre's real photographs as a 3D coverflow: the current photo sits in front, its neighbours turn
 * away in perspective. Auto-advances, and can be dragged or stepped with the arrows.
 */
export function GalleryTeaser({ items }: { items: GalleryItem[] }) {
  const pics = items.slice(0, 8);
  const [cur, setCur] = useState(0);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();
  const n = pics.length;
  const go = (d: number) => setCur((c) => (c + d + n) % n);

  useEffect(() => {
    if (hold || reduce || n < 2) return;
    const id = setInterval(() => setCur((c) => (c + 1) % n), 4000);
    return () => clearInterval(id);
  }, [hold, reduce, n]);
  if (!n) return null;

  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="relative h-[340px] [perspective:1600px] sm:h-[440px] lg:h-[500px]">
        {pics.map((g, i) => {
          let off = i - cur;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          return (
            <motion.button
              key={g.id}
              type="button"
              aria-label={g.title}
              onClick={() => (off === 0 ? undefined : go(off))}
              drag={off === 0 && !reduce ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
              animate={{
                x: `${off * 58}%`,
                rotateY: off === 0 ? 0 : off > 0 ? -38 : 38,
                scale: off === 0 ? 1 : 0.8,
                z: -abs * 120,
                opacity: abs > 2 ? 0 : 1 - abs * 0.18,
              }}
              transition={{ type: "spring", stiffness: 140, damping: 22 }}
              style={{ zIndex: 10 - abs }}
              className={`absolute top-0 left-1/2 -ml-[min(36vw,330px)] h-full w-[min(72vw,660px)] overflow-hidden rounded-[2rem] bg-navy shadow-[0_40px_80px_-30px_rgba(6,21,40,0.6)] ${off === 0 ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
            >
              <Image src={g.imageUrl} alt={g.alt} fill sizes="660px" draggable={false} className={`object-cover ${off === 0 && !reduce ? "vh-kenburns" : ""}`} />
              <span className={`absolute inset-0 bg-gradient-to-t from-night/85 via-night/5 to-transparent transition-opacity ${off === 0 ? "opacity-100" : "opacity-60"}`} />
              <span className={`absolute inset-x-0 bottom-0 p-6 text-left text-white transition-all duration-500 sm:p-8 ${off === 0 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                {g.area && <span className="block text-[11px] font-bold tracking-[0.22em] text-saffron uppercase">{g.area}</span>}
                <span className="mt-1 block font-display text-2xl font-extrabold sm:text-3xl">{g.title}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy ring-1 ring-navy/15 transition hover:bg-navy hover:text-white"><ArrowLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy ring-1 ring-navy/15 transition hover:bg-navy hover:text-white"><ArrowRight className="h-5 w-5" /></button>
          <span className="ml-2 font-display text-sm font-bold text-navy/50 tabular-nums">{String(cur + 1).padStart(2, "0")} <span className="text-navy/25">/ {String(n).padStart(2, "0")}</span></span>
          <span className="ml-2 hidden gap-1.5 sm:flex" aria-hidden>
            {pics.map((g, i) => <span key={g.id} className={`h-1.5 rounded-full transition-all duration-500 ${i === cur ? "w-8 bg-gradient-to-r from-green to-purple" : "w-2 bg-navy/15"}`} />)}
          </span>
        </div>
        <Link href="/gallery" className="group inline-flex items-center gap-2 font-bold text-navy">
          <span className="border-b-2 border-saffron/50 pb-0.5 transition group-hover:border-saffron">Open the full gallery</span>
          <ArrowUpRight className="h-4 w-4 text-saffron transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
