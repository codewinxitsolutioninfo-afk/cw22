import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Facility } from "@/data/types";
import { Icon } from "@/components/site/Icon";
import { isPlaceholder } from "@/lib/site";
import { stagger } from "./ui";

const SIZES = ["lg:col-span-2 lg:row-span-2", "", "", "lg:col-span-2", "", "", "", ""];
const TONES = [
  "bg-gradient-to-br from-green to-[#1d6f3b] text-white",
  "bg-gradient-to-br from-purple to-[#4b3384] text-white",
  "bg-night text-white",
  "bg-gradient-to-br from-teal to-[#0d6f6b] text-white",
];

/** Bento grid: confirmed facilities are bold tiles; ones still being confirmed are quiet outlined tiles. */
export function FacilitiesBento({ facilities }: { facilities: Facility[] }) {
  const confirmed = facilities.filter((f) => f.verified);
  const pending = facilities.filter((f) => !f.verified);
  return (
    <>
      <ul className="vh-stagger grid auto-rows-[minmax(170px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {confirmed.map((f, i) => (
          <li key={f.id} style={stagger(i)} className={`group relative overflow-hidden rounded-[1.75rem] p-6 ${TONES[i % TONES.length]} ${SIZES[i] ?? ""}`}>
            <div aria-hidden className="dot-grid-light absolute inset-0 opacity-50" />
            <Icon name={f.icon} className={`absolute -right-6 -bottom-6 text-white/10 transition duration-700 group-hover:scale-110 group-hover:rotate-6 ${i === 0 ? "h-56 w-56" : "h-32 w-32"}`} />
            <div className="relative flex h-full flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><Icon name={f.icon} className="h-6 w-6" /></span>
              <h3 className={`mt-auto pt-6 font-display font-extrabold tracking-tight ${i === 0 ? "text-3xl sm:text-4xl" : "text-xl"}`}>{f.name}</h3>
              <p className={`mt-2 text-white/75 ${i === 0 ? "max-w-sm text-lg" : "text-sm"}`}>{f.description}</p>
            </div>
          </li>
        ))}
        <li style={stagger(confirmed.length)} className="flex flex-col justify-between rounded-[1.75rem] bg-saffron-50 p-6 ring-1 ring-saffron/20">
          <p className="font-display text-xl font-extrabold text-navy">See every facility</p>
          <Link href="/facilities" className="group inline-flex items-center gap-1.5 font-bold text-[#b35f00]">Facilities page <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></Link>
        </li>
      </ul>
      {pending.length > 0 && (
        <div className="mt-6 rounded-[1.75rem] border border-dashed border-amber-300 bg-amber-50/50 p-5">
          <p className="text-xs font-bold tracking-wider text-amber-800 uppercase">Being confirmed with the hospital (shown only to help the hospital fill in details)</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pending.map((f) => (
              <li key={f.id} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-navy ring-1 ring-amber-200" title={isPlaceholder(f.description) ? f.description : undefined}>
                <Icon name={f.icon} className="h-4 w-4 text-amber-700" /> {f.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
