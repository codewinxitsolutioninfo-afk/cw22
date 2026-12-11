"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryItem } from "@/data/types";

/** Masonry gallery with a keyboard-friendly lightbox. */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const areas = ["All", ...Array.from(new Set(items.map((g) => g.area).filter(Boolean) as string[]))];
  const shown = items.filter((g) => filter === "All" || g.area === filter);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, go]);

  const cur = open !== null ? shown[open] : null;
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {areas.map((a) => (
          <button key={a} type="button" onClick={() => setFilter(a)} aria-pressed={filter === a}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === a ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/10 hover:ring-green"}`}>{a}</button>
        ))}
      </div>
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {shown.map((g, i) => (
          <li key={g.id} className="mb-5 break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-navy text-left ring-1 ring-navy/8" aria-label={`View larger: ${g.title}`}>
              <Image src={g.imageUrl} alt={g.alt} width={g.width} height={g.height} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-auto w-full transition duration-700 group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-night/75 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                <span>
                  {g.area && <span className="block text-[10px] font-bold tracking-[0.2em] text-white/60 uppercase">{g.area}</span>}
                  <span className="font-display text-lg font-bold">{g.title}</span>
                </span>
                <Expand className="h-5 w-5 opacity-0 transition group-hover:opacity-100" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.title} className="fixed inset-0 z-[70] flex items-center justify-center bg-night/95 p-4 backdrop-blur" onClick={() => setOpen(null)}>
          <div className="relative max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={cur.imageUrl} alt={cur.alt} width={cur.width} height={cur.height} sizes="90vw" className="mx-auto max-h-[80vh] w-auto rounded-2xl object-contain" />
            <p className="mt-4 text-center font-display text-lg font-bold text-white">{cur.title} <span className="text-sm font-normal text-white/50">· {(open ?? 0) + 1} / {shown.length}</span></p>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute top-1/2 left-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30"><ChevronLeft className="h-6 w-6" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute top-1/2 right-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30"><ChevronRight className="h-6 w-6" /></button>
          </div>
          <button type="button" onClick={() => setOpen(null)} aria-label="Close" autoFocus className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30"><X className="h-6 w-6" /></button>
        </div>
      )}
    </>
  );
}
