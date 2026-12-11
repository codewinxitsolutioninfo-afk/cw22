import { MapPin } from "lucide-react";

/**
 * "Families come from" orbit: Latur at the centre, the service-area towns on two slowly turning rings.
 * Purely a list of towns from src/data/hospital.ts (no distances or patient numbers implied).
 */
export function ReachOrbit({ city, towns }: { city: string; towns: string[] }) {
  const others = towns.filter((t) => t !== city);
  const inner = others.slice(0, Math.ceil(others.length / 2));
  const outer = others.slice(inner.length);
  const ring = (list: string[], radius: number, dur: string, offset = 0) => (
    <div aria-hidden className="vh-orbit absolute inset-0" style={{ ["--dur" as string]: dur }}>
      {list.map((t, i) => {
        const a = ((i / list.length) * 360 + offset) * (Math.PI / 180);
        return (
          <div key={t} className="absolute" style={{ left: `calc(50% + ${Math.cos(a) * radius}%)`, top: `calc(50% + ${Math.sin(a) * radius}%)`, transform: "translate(-50%,-50%)" }}>
            <span className="vh-counter inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold whitespace-nowrap text-navy shadow-[0_10px_24px_-12px_rgba(11,36,66,0.5)] ring-1 ring-navy/8 sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden />{t}
            </span>
          </div>
        );
      })}
    </div>
  );
  return (
    <div className="relative mx-auto aspect-square w-[84%] max-w-[560px] sm:w-full">
      <div aria-hidden className="absolute inset-[20%] rounded-full border border-dashed border-teal/30" />
      <div aria-hidden className="absolute inset-[7%] rounded-full border border-dashed border-purple/25" />
      <div aria-hidden className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(41,148,71,0.18),transparent_70%)]" />
      {ring(inner, 30, "70s")}
      {ring(outer, 43, "110s", 30)}
      <div className="absolute top-1/2 left-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-navy text-white shadow-[0_20px_50px_-15px_rgba(11,36,66,0.7)] ring-8 ring-white sm:h-32 sm:w-32">
        <span className="vh-ping-soft absolute inset-0 rounded-full bg-green/40" aria-hidden />
        <MapPin className="relative h-6 w-6 text-green" aria-hidden />
        <span className="relative font-display text-lg font-extrabold">{city}</span>
        <span className="relative text-[10px] tracking-wider text-white/60 uppercase">Centre</span>
      </div>
      <ul className="sr-only">{others.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}
