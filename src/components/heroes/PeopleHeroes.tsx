import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { DoctorWithDept } from "@/lib/data";
import { BrandMark } from "@/components/site/BrandLogos";
import { real } from "@/lib/site";
import { Eyebrow, HeroCrumbs, HeroCtas, HeroShell, InfoStrip, initials } from "./shared";

/* ---------------- About: light, editorial, two halves meeting in the middle ---------------- */
export function AboutHero({ crumbs, stats, ortho, neuro }: {
  crumbs: { name: string; href: string }[];
  stats: { value: string; label: string }[];
  ortho: { name: string; lead: string };
  neuro: { name: string; lead: string };
}) {
  return (
    <HeroShell dark={false} className="bg-mist">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <HeroCrumbs items={crumbs} dark={false} />
        <div className="mt-8 text-center">
          <Eyebrow className="text-saffron">About us</Eyebrow>
          <h1 className="vh-rise mx-auto mt-4 max-w-5xl font-display text-[2.6rem] leading-[0.98] font-extrabold tracking-[-0.04em] text-navy sm:text-7xl lg:text-[5.5rem]" style={{ ["--d" as string]: "120ms" }}>
            <span className="text-green">Bones</span> &amp; <span className="bg-gradient-to-r from-[#2f7bff] via-purple to-[#ff3b5c] bg-clip-text text-transparent">brains</span>,<br className="hidden sm:block" /> under one roof.
          </h1>
          <p className="vh-rise mx-auto mt-6 max-w-2xl text-lg text-muted" style={{ ["--d" as string]: "200ms" }}>Vighnaharta Ortho &amp; Neurocare in Sawe Wadi, Latur, brings orthopedic care and paediatric neurology together, with one front desk for families.</p>
        </div>
      </div>

      {/* the two halves */}
      <div className="relative mx-auto mt-12 grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <Link href="/orthopedic-care" className="vh-slide-l group relative flex min-h-[300px] items-end overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0f3d22] to-night p-8 text-white">
          <div className="absolute top-0 right-6 h-[70%] w-[30%] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] transition duration-700 group-hover:scale-105"><Image src="/images/3d/knee.webp" alt="" fill sizes="240px" className="object-contain" /></div>
          <div className="relative">
            <span className="inline-flex rounded-xl bg-white p-1"><BrandMark brand="ortho" sizes="40px" className="h-9 w-9" /></span>
            <p className="mt-4 font-display text-3xl font-extrabold">{ortho.name}</p>
            <p className="mt-1 text-white/65">Led by {ortho.lead}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#8fe3a1]">Explore <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
          </div>
        </Link>
        <Link href="/paediatric-neurology" className="vh-slide-r group relative flex min-h-[300px] items-end overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0b1f55] to-[#040b1c] p-8 text-white">
          <div className="absolute -top-2 -right-4 h-[58%] w-[50%] transition duration-700 group-hover:scale-105"><Image src="/images/3d/brain-side.webp" alt="" fill sizes="320px" className="object-contain" /></div>
          <div className="relative">
            <span className="inline-flex rounded-xl bg-white p-1"><BrandMark brand="neuro" sizes="40px" className="h-8 w-10" /></span>
            <p className="mt-4 font-display text-3xl font-extrabold">{neuro.name}</p>
            <p className="mt-1 text-white/65">Led by {neuro.lead}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#8fc4ff]">Explore <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
          </div>
        </Link>
        <span aria-hidden className="absolute top-1/2 left-1/2 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white font-display text-3xl font-light text-navy shadow-xl ring-8 ring-mist md:flex">+</span>
      </div>

      {/* facts, inline — no boxes */}
      <dl className="mx-auto mt-10 flex max-w-7xl flex-wrap justify-center gap-x-12 gap-y-6 px-4 pb-12 sm:px-6 lg:px-8">
        {stats.map((st) => (
          <div key={st.label} className="text-center">
            <dt className="order-2 text-xs font-bold tracking-[0.16em] text-muted uppercase">{st.label}</dt>
            <dd className="font-display text-4xl font-extrabold text-navy">{st.value}</dd>
          </div>
        ))}
      </dl>
      <InfoStrip dark={false} />
    </HeroShell>
  );
}

/* ---------------- Doctors: two tilted ID slabs ---------------- */
const TONE = {
  "orthopedic-care": { grad: "from-green via-[#1f8a64] to-[#0f3d22]", brand: "ortho" as const, text: "text-[#8fe3a1]" },
  "paediatric-neurology": { grad: "from-purple via-[#3d2a9a] to-[#0b1f55]", brand: "neuro" as const, text: "text-[#c9a8ff]" },
  rehabilitation: { grad: "from-teal to-night", brand: "neuro" as const, text: "text-[#7fe0da]" },
};

export function DoctorsHero({ crumbs, doctors }: { crumbs: { name: string; href: string }[]; doctors: DoctorWithDept[] }) {
  return (
    <HeroShell>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_40%_60%_at_25%_60%,rgba(41,148,71,0.25),transparent_70%),radial-gradient(ellipse_40%_60%_at_80%_50%,rgba(109,50,168,0.35),transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <HeroCrumbs items={crumbs} />
          <div className="mt-6"><Eyebrow className="text-saffron">Our specialists</Eyebrow></div>
          <h1 className="vh-rise mt-4 font-display text-5xl leading-[1] font-extrabold tracking-[-0.035em] sm:text-7xl" style={{ ["--d" as string]: "120ms" }}>Meet the<br /><span className="bg-gradient-to-r from-[#7ee08f] via-saffron to-[#c9a8ff] bg-clip-text text-transparent">doctors.</span></h1>
          <p className="vh-rise mt-6 max-w-md text-lg text-white/70" style={{ ["--d" as string]: "200ms" }}>One specialist leads each department. Qualifications are shown exactly as listed by the hospital.</p>
          <HeroCtas className="mt-8" />
        </div>
        <div className="relative flex flex-col items-center justify-center gap-6 sm:flex-row lg:col-span-7 [perspective:1400px]">
          {doctors.map((d, i) => {
            const t = TONE[d.departmentSlug];
            return (
              <Link key={d.slug} href={`/doctors/${d.slug}`}
                className={`vh-rise group relative block w-full max-w-[300px] overflow-hidden rounded-[2rem] bg-gradient-to-b ${t.grad} p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-700 hover:!rotate-0 hover:-translate-y-2 ${i % 2 ? "sm:mt-16 sm:rotate-[4deg]" : "sm:rotate-[-4deg]"}`}
                style={{ ["--d" as string]: `${300 + i * 160}ms` }}>
                <BrandMark brand={t.brand} sizes="200px" className="absolute -right-8 -bottom-8 h-48 w-48 opacity-10" />
                <span className="inline-flex rounded-xl bg-white p-1"><BrandMark brand={t.brand} sizes="40px" className="h-9 w-10" /></span>
                <span className="mt-6 block font-display text-[5.5rem] leading-none font-extrabold tracking-tighter text-white/90" aria-hidden>{initials(d.name)}</span>
                <span className="mt-4 block font-display text-2xl font-extrabold">{`${d.honorific ?? ""} ${d.name}`.trim()}</span>
                <span className={`block text-xs font-bold tracking-[0.16em] uppercase ${t.text}`}>{d.role}</span>
                <span className="mt-4 block text-sm leading-snug text-white/70">{d.qualifications.join(" · ")}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold">View profile <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </Link>
            );
          })}
        </div>
      </div>
      <InfoStrip />
    </HeroShell>
  );
}

/* ---------------- Doctor profile: full-bleed split ---------------- */
export function DoctorHero({ crumbs, d, appt }: { crumbs: { name: string; href: string }[]; d: DoctorWithDept; appt: string }) {
  const t = TONE[d.departmentSlug];
  const full = `${d.honorific ?? ""} ${d.name}`.trim();
  return (
    <HeroShell>
      <div className="grid lg:min-h-[560px] lg:grid-cols-2">
        <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${t.grad} px-6 py-16`}>
          <div aria-hidden className="dot-grid-light absolute inset-0 opacity-40" />
          <BrandMark brand={t.brand} sizes="520px" className="absolute h-[120%] w-[120%] opacity-[0.07]" />
          {d.photoUrl ? (
            <div className="vh-rise relative h-80 w-64 overflow-hidden rounded-[2rem] ring-4 ring-white/20"><Image src={d.photoUrl} alt={`Photograph of ${full}`} fill sizes="260px" className="object-cover object-top" /></div>
          ) : (
            <span className="vh-rise relative font-display text-[9rem] leading-none font-extrabold tracking-tighter text-white sm:text-[12rem]" aria-hidden>{initials(d.name)}</span>
          )}
          <span className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-navy"><BrandMark brand={t.brand} sizes="24px" className="h-5 w-6" />{d.department?.name}</span>
        </div>
        <div className="relative flex flex-col justify-center px-4 py-14 sm:px-10 lg:px-14">
          <HeroCrumbs items={crumbs} />
          <p className={`vh-rise mt-6 text-xs font-bold tracking-[0.22em] uppercase ${t.text}`}>{d.role}</p>
          <h1 className="vh-rise mt-3 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] sm:text-6xl" style={{ ["--d" as string]: "120ms" }}>{full}</h1>
          <ol className="vh-rise mt-8 space-y-3" style={{ ["--d" as string]: "200ms" }}>
            {d.qualifications.map((q) => <li key={q} className="flex items-start gap-3 text-white/85"><span aria-hidden className={`mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br ${t.grad}`} />{q}</li>)}
          </ol>
          <p className="vh-rise mt-6 text-sm text-white/60" style={{ ["--d" as string]: "240ms" }}>
            Medical registration: {real(d.registrationNo) ? d.registrationNo : <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs text-amber-800">[Registration no. to be added]</span>}
          </p>
          {d.verified && <p className="mt-2 flex items-center gap-1.5 text-xs text-white/55"><BadgeCheck className="h-4 w-4 text-[#8fe3a1]" aria-hidden /> Details as listed by the hospital</p>}
          <HeroCtas appt={appt} className="mt-8" />
        </div>
      </div>
      <InfoStrip />
    </HeroShell>
  );
}
