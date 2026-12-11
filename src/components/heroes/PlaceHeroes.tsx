import Image from "next/image";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { Facility, GalleryItem } from "@/data/types";
import { Icon } from "@/components/site/Icon";
import { hospital } from "@/data/hospital";
import { real, telHref } from "@/lib/site";
import { Eyebrow, HeroCrumbs, HeroCtas, HeroShell, InfoStrip } from "./shared";

/* ---------------- Gallery: moving photo columns ---------------- */
export function GalleryHero({ crumbs, items }: { crumbs: { name: string; href: string }[]; items: GalleryItem[] }) {
  const cols = [items, [...items].reverse(), [...items.slice(2), ...items.slice(0, 2)]];
  const areas = Array.from(new Set(items.map((g) => g.area).filter(Boolean)));
  return (
    <HeroShell>
      <div className="relative min-h-[600px]">
        {/* photo wall */}
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[62%] grid-cols-3 gap-4 overflow-hidden px-4 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] md:grid">
          {cols.map((col, ci) => (
            <div key={ci} className={ci === 1 ? "vh-col-down" : "vh-col-up"}>
              {[...col, ...col].map((g, i) => (
                <div key={i} className="relative mb-4 aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={g.imageUrl} alt="" fill sizes="280px" className="object-cover" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/10" />
        <div className="relative mx-auto flex min-h-[600px] max-w-7xl flex-col justify-center px-4 py-14 sm:px-6 lg:px-8">
          <HeroCrumbs items={crumbs} />
          <div className="mt-6"><Eyebrow className="text-saffron">Inside the centre</Eyebrow></div>
          <h1 className="vh-rise mt-4 max-w-xl font-display text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-7xl" style={{ ["--d" as string]: "120ms" }}>Step inside<br /><span className="text-saffron">before</span> you visit.</h1>
          <p className="vh-rise mt-6 max-w-md text-lg text-white/70" style={{ ["--d" as string]: "200ms" }}>Real photographs of the centre in Sawe Wadi, Latur. No patients are shown.</p>
          <div className="vh-rise mt-8 flex items-baseline gap-6" style={{ ["--d" as string]: "260ms" }}>
            <p><span className="font-display text-5xl font-extrabold">{String(items.length).padStart(2, "0")}</span> <span className="text-sm text-white/55">photographs</span></p>
            <p className="text-sm text-white/55">{areas.join(" · ")}</p>
          </div>
        </div>
      </div>
      <InfoStrip />
    </HeroShell>
  );
}

/* ---------------- Facilities: blueprint ---------------- */
export function FacilitiesHero({ crumbs, facilities }: { crumbs: { name: string; href: string }[]; facilities: Facility[] }) {
  const ready = facilities.filter((f) => f.verified);
  const names = facilities.map((f) => f.name);
  return (
    <HeroShell className="bg-[#0a2a55]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:120px_120px,120px_120px,24px_24px,24px_24px]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,transparent,rgba(4,16,40,0.85))]" />
      {/* giant outlined names drifting */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[14%] -z-10 space-y-2 overflow-hidden opacity-[0.14]">
        <div className="vh-tick-x flex w-max gap-12 font-display text-[7rem] leading-none font-extrabold whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1.5px_rgba(255,255,255,0.5)]">{[...names, ...names].map((n, i) => <span key={i}>{n}</span>)}</div>
        <div className="vh-tick-x-rev flex w-max gap-12 font-display text-[7rem] leading-none font-extrabold whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1.5px_rgba(127,224,218,0.5)]">{[...names, ...names].reverse().map((n, i) => <span key={i}>{n}</span>)}</div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8">
        <HeroCrumbs items={crumbs} />
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow className="text-[#7fe0da]">Facilities · floor guide</Eyebrow>
            <h1 className="vh-rise mt-4 font-display text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-7xl" style={{ ["--d" as string]: "120ms" }}>What&apos;s inside<br />the centre.</h1>
            <p className="vh-rise mt-6 max-w-lg text-lg text-white/70" style={{ ["--d" as string]: "200ms" }}>Spaces for orthopedic consultations, paediatric neurology, EEG and child neuro rehabilitation, all in one place.</p>
            <HeroCtas className="mt-8" />
          </div>
          {/* legend like an architect's key */}
          <ul className="vh-rise grid grid-cols-2 gap-x-6 gap-y-4 border-l border-dashed border-white/25 pl-6" style={{ ["--d" as string]: "300ms" }}>
            {facilities.map((f, i) => (
              <li key={f.id} className={`flex items-center gap-3 ${f.verified ? "text-white" : "text-white/40"}`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${f.verified ? "border-[#7fe0da]/60 text-[#7fe0da]" : "border-dashed border-white/25"}`}><Icon name={f.icon} className="h-5 w-5" /></span>
                <span><span className="block font-mono text-[10px] text-white/40">{String(i + 1).padStart(2, "0")}</span><span className="text-sm font-semibold">{f.name}</span>{!f.verified && <span className="block text-[10px] text-amber-300">being confirmed</span>}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-xs text-white/40">{ready.length} confirmed · {facilities.length - ready.length} being confirmed with the hospital</p>
      </div>
      <InfoStrip />
    </HeroShell>
  );
}

/* ---------------- Contact: big tappable numbers + location radar ---------------- */
export function ContactHero({ crumbs, towns }: { crumbs: { name: string; href: string }[]; towns: string[] }) {
  const s = hospital;
  const phones = [s.phone, ...(s.altPhone ? [s.altPhone] : [])].filter(Boolean) as string[];
  const wa = real(s.whatsapp) ? `https://wa.me/${s.whatsapp}` : null;
  const others = towns.filter((t) => t !== s.address.city).slice(0, 8);
  return (
    <HeroShell dark={false} className="bg-gradient-to-br from-saffron-50 via-white to-teal-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <HeroCrumbs items={crumbs} dark={false} />
          <div className="mt-6"><Eyebrow className="text-saffron">Contact &amp; location</Eyebrow></div>
          <h1 className="vh-rise mt-4 font-display text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] text-navy sm:text-6xl" style={{ ["--d" as string]: "120ms" }}>Call, message<br />or drop by.</h1>
          <div className="vh-rise mt-8 space-y-1" style={{ ["--d" as string]: "200ms" }}>
            {phones.map((p) => <a key={p} href={telHref(p)} className="group flex items-center gap-3 font-display text-3xl font-extrabold text-navy sm:text-4xl"><Phone className="h-6 w-6 text-saffron transition group-hover:rotate-12" aria-hidden /><span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_3px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_3px]">{p}</span></a>)}
            {real(s.landline) && <p className="pl-9 text-muted">Landline {s.landline}</p>}
          </div>
          <p className="vh-rise mt-6 flex items-start gap-2 text-lg text-navy" style={{ ["--d" as string]: "240ms" }}><MapPin className="mt-1 h-5 w-5 shrink-0 text-green" aria-hidden />{s.address.line1}, {s.address.line2}, {s.address.city} {s.address.postalCode}</p>
          <div className="vh-rise mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "300ms" }}>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"><MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp</a>}
            {real(s.mapLink) && <a href={s.mapLink!} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5"><Navigation className="h-4 w-4" aria-hidden /> Get directions</a>}
          </div>
        </div>
        {/* radar */}
        <div className="relative mx-auto aspect-square w-full max-w-[480px]" aria-label={`Families visit from ${others.join(", ")}`}>
          {[1, 0.74, 0.48].map((k) => <span key={k} aria-hidden className="absolute rounded-full border border-navy/10" style={{ inset: `${(1 - k) * 50}%` }} />)}
          <span aria-hidden className="vh-radar absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(240,138,28,0.35),transparent_25%)]" />
          {others.map((t, i) => {
            const a = (i / others.length) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 37 : 25;
            return <span key={t} className="vh-rise absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1 text-xs font-bold whitespace-nowrap text-navy shadow-md ring-1 ring-navy/8" style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%`, ["--d" as string]: `${400 + i * 90}ms` }}>{t}</span>;
          })}
          <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green to-purple text-white shadow-[0_16px_40px_-10px_rgba(109,50,168,0.7)]">
              <span className="vh-ping-soft absolute inset-0 rounded-full bg-saffron/40" />
              <MapPin className="relative h-7 w-7" aria-hidden />
            </span>
            <span className="mt-2 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">Vighnaharta · Sawe Wadi</span>
          </span>
        </div>
      </div>
      <InfoStrip dark={false} />
    </HeroShell>
  );
}
