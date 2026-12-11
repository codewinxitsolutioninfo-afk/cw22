import { Clock, MapPin, Navigation, Phone, Siren } from "lucide-react";
import type { Hospital } from "@/data/hospital";
import { AddressLines, HOURS_FALLBACK, PhoneLinks } from "@/components/site/PhoneLinks";
import { real } from "@/lib/site";

/** Location, phone and timings laid out as a "visit pass" ticket, with the live map as its second half. */
export function VisitPass({ s }: { s: Hospital }) {
  const directions = real(s.mapLink) ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name} ${s.address.city}`)}`;
  return (
    <div className="vh-scale-in grid overflow-hidden rounded-[2rem] bg-white shadow-[0_50px_100px_-50px_rgba(11,36,66,0.55)] ring-1 ring-navy/8 lg:grid-cols-[1fr_auto_1.1fr]">
      <div className="relative p-7 sm:p-10">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-extrabold tracking-[0.25em] text-navy/50 uppercase">Visit pass</p>
          <p className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-bold tracking-wider text-green uppercase">{s.address.city}</p>
        </div>
        <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy">{s.name}</h3>
        <dl className="mt-7 grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-navy/50 uppercase"><MapPin className="h-3.5 w-3.5" aria-hidden /> Address</dt>
            <dd className="mt-1.5 font-semibold text-navy"><AddressLines s={s} /></dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-navy/50 uppercase"><Phone className="h-3.5 w-3.5" aria-hidden /> Call</dt>
            <dd className="mt-1.5"><PhoneLinks s={s} sep=" · " linkClassName="font-display text-lg font-bold text-navy hover:text-green" /></dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-navy/50 uppercase"><Clock className="h-3.5 w-3.5" aria-hidden /> OPD timings</dt>
            <dd className="mt-1.5 font-semibold text-navy">{real(s.openingHours) ?? HOURS_FALLBACK}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-green">
            <Navigation className="h-4 w-4" aria-hidden /> Get directions
          </a>
        </div>
        <p className="mt-7 flex gap-2 rounded-2xl bg-red-50 p-3.5 text-xs leading-relaxed text-red-800"><Siren className="h-4 w-4 shrink-0" aria-hidden />{s.emergencyNote}</p>
      </div>

      {/* perforation */}
      <div aria-hidden className="relative hidden w-8 lg:block">
        <span className="absolute -top-4 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full bg-mist" />
        <span className="absolute top-6 bottom-6 left-1/2 border-l-2 border-dashed border-navy/15" />
        <span className="absolute -bottom-4 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full bg-mist" />
      </div>

      <div className="relative min-h-80 bg-[#e7efeb]">
        {real(s.mapEmbedUrl) && (
          <iframe title={`Map showing ${s.name}, ${s.address.city}`} src={s.mapEmbedUrl!} className="absolute inset-0 h-full w-full border-0 grayscale-[30%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        )}
      </div>
    </div>
  );
}
