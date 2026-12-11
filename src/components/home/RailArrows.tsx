"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Prev / next buttons that slide a horizontal scroll rail by about one item. */
export function RailArrows({ target }: { target: string }) {
  const slide = (dir: number) => {
    const el = document.getElementById(target);
    if (el) el.scrollBy({ left: dir * Math.min(460, el.clientWidth * 0.85), behavior: "smooth" });
  };
  const cls = "inline-flex h-11 w-11 items-center justify-center rounded-full text-navy ring-1 ring-navy/15 transition hover:bg-navy hover:text-white";
  return (
    <div className="hidden gap-2 sm:flex">
      <button type="button" onClick={() => slide(-1)} aria-label="Previous" aria-controls={target} className={cls}><ArrowLeft className="h-5 w-5" /></button>
      <button type="button" onClick={() => slide(1)} aria-label="Next" aria-controls={target} className={cls}><ArrowRight className="h-5 w-5" /></button>
    </div>
  );
}
