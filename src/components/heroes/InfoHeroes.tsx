import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowDown, CalendarDays, ClipboardList, Clock3, MessageCircle, PhoneCall } from "lucide-react";
import type { Service } from "@/data/types";
import { BrandMark } from "@/components/site/BrandLogos";
import { Icon } from "@/components/site/Icon";
import { Eyebrow, HeroCrumbs, HeroCtas, HeroShell, InfoStrip } from "./shared";
import { ReadingProgress } from "./ReadingProgress";

/* ---------------- Book appointment: bright gradient + 3 animated steps ---------------- */
const STEPS = [
  { icon: ClipboardList, t: "Fill in the enquiry", d: "Patient details and the department." },
  { icon: MessageCircle, t: "Send it on WhatsApp", d: "It opens ready to send to the hospital." },
  { icon: PhoneCall, t: "We call to confirm", d: "Confirmed only when our team contacts you." },
];
export function AppointmentHero({ crumbs }: { crumbs: { name: string; href: string }[] }) {
  return (
    <HeroShell className="bg-gradient-to-br from-[#0f5a2c] via-[#1f6f7a] to-[#4a2492]">
      <div aria-hidden className="absolute -top-32 -left-24 -z-10 h-96 w-96 rounded-full bg-[#7ee08f]/25 blur-3xl" />
      <div aria-hidden className="absolute -right-24 -bottom-32 -z-10 h-96 w-96 rounded-full bg-[#ff5c7a]/25 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:px-8">
        <HeroCrumbs items={crumbs} />
        <div className="mt-6 text-center">
          <Eyebrow className="text-white/80">Appointments</Eyebrow>
          <h1 className="vh-rise mt-4 font-display text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-7xl" style={{ ["--d" as string]: "120ms" }}>Book in three steps.</h1>
          <p className="vh-rise mx-auto mt-5 max-w-xl text-lg text-white/75" style={{ ["--d" as string]: "200ms" }}>One enquiry for Orthopedic &amp; Joint Care, Paediatric Neurology and Rehabilitation.</p>
        </div>
        <ol className="relative mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-3">
          <span aria-hidden className="absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-white/15 sm:block" />
          <span aria-hidden className="vh-grow-x absolute top-7 left-[16%] hidden h-0.5 bg-gradient-to-r from-[#7ee08f] via-saffron to-[#ff8197] sm:block" />
          {STEPS.map((st, i) => (
            <li key={st.t} className="vh-rise relative text-center" style={{ ["--d" as string]: `${350 + i * 300}ms` }}>
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)]">
                <st.icon className="h-6 w-6" aria-hidden />
                <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-saffron text-xs font-extrabold text-white">{i + 1}</span>
              </span>
              <p className="mt-4 font-display text-lg font-extrabold">{st.t}</p>
              <p className="text-sm text-white/70">{st.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col items-center gap-4">
          <a href="#appointment-form" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-navy shadow-xl transition hover:-translate-y-0.5">Start the enquiry <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden /></a>
          <p className="flex items-center gap-2 text-sm text-white/75"><AlertTriangle className="h-4 w-4 text-[#ffd27a]" aria-hidden /> Emergency? Call 108 or go to the nearest emergency department.</p>
        </div>
      </div>
    </HeroShell>
  );
}

/* ---------------- Health articles: light editorial cover ---------------- */
export function ArticlesHero({ crumbs, topics, latest }: {
  crumbs: { name: string; href: string }[];
  topics: { key: string; label: string; count: number }[];
  latest: { slug: string; title: string; label: string; dept: string | null }[];
}) {
  return (
    <HeroShell dark={false} className="bg-[#fbf7f0]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(0deg,transparent,transparent_31px,rgba(11,36,66,0.05)_32px)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <HeroCrumbs items={crumbs} dark={false} />
          <div className="mt-6 flex items-center gap-4 border-y-2 border-navy py-2 text-[11px] font-bold tracking-[0.25em] text-navy uppercase">
            <span>The Vighnaharta health journal</span><span className="ml-auto text-muted">Latur · Plain language</span>
          </div>
          <h1 className="vh-rise mt-6 font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] text-navy sm:text-[5.2rem]" style={{ ["--d" as string]: "120ms" }}>Health,<br /><em className="font-semibold text-green not-italic">explained</em> simply.</h1>
          <p className="vh-rise mt-6 max-w-xl text-lg text-muted" style={{ ["--d" as string]: "200ms" }}>Practical guides for patients and parents on bones, joints, childhood neurology, epilepsy, development and rehabilitation.</p>
          <ul className="vh-rise mt-8 flex flex-wrap gap-x-5 gap-y-2" style={{ ["--d" as string]: "260ms" }}>
            {topics.map((t) => <li key={t.key}><a href={`#${t.key}`} className="text-sm font-bold text-navy underline decoration-saffron/50 decoration-2 underline-offset-4 hover:decoration-saffron">{t.label} <span className="text-muted">({t.count})</span></a></li>)}
          </ul>
        </div>
        {/* stacked "pages" of the newest guides */}
        <div className="relative h-[360px] lg:col-span-5">
          {latest.slice(0, 3).map((a, i) => (
            <Link key={a.slug} href={`/health-articles/${a.slug}`}
              className="vh-rise group absolute inset-x-6 block rounded-2xl bg-white p-6 shadow-[0_24px_50px_-24px_rgba(11,36,66,0.45)] ring-1 ring-navy/8 transition duration-500 hover:z-10 hover:!rotate-0 hover:-translate-y-2"
              style={{ top: `${i * 92}px`, rotate: `${[-3, 2, -1][i]}deg`, ["--d" as string]: `${300 + i * 150}ms`, zIndex: 3 - i }}>
              <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${a.dept === "orthopedic-care" ? "text-green" : a.dept === "paediatric-neurology" ? "text-purple" : "text-teal"}`}>{a.label}</span>
              <span className="mt-2 block font-display text-xl leading-snug font-extrabold text-navy group-hover:text-green">{a.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </HeroShell>
  );
}

/* ---------------- Article: reading view with progress bar ---------------- */
export function ArticleHero({ crumbs, title, excerpt, label, dept, date, minutes }: {
  crumbs: { name: string; href: string }[]; title: string; excerpt: string; label: string; dept: string | null; date: string; minutes: number;
}) {
  const color = dept === "orthopedic-care" ? "from-green to-saffron" : dept === "paediatric-neurology" ? "from-purple to-[#ff5c7a]" : "from-teal to-green";
  return (
    <HeroShell dark={false} className="bg-[#fbf7f0]">
      <ReadingProgress className={`bg-gradient-to-r ${color}`} />
      <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
        <div className="flex justify-center"><HeroCrumbs items={crumbs} dark={false} /></div>
        <p className={`vh-rise mt-8 inline-block bg-gradient-to-r ${color} bg-clip-text text-xs font-extrabold tracking-[0.25em] text-transparent uppercase`}>{label}</p>
        <h1 className="vh-rise mt-4 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-navy sm:text-5xl" style={{ ["--d" as string]: "100ms" }}>{title}</h1>
        <p className="vh-rise mx-auto mt-5 max-w-2xl text-lg text-muted" style={{ ["--d" as string]: "180ms" }}>{excerpt}</p>
        <p className="vh-rise mt-6 flex items-center justify-center gap-5 text-sm font-semibold text-navy/70" style={{ ["--d" as string]: "240ms" }}>
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden />{date}</span>
          <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" aria-hidden />{minutes} min read</span>
        </p>
        <span aria-hidden className={`mx-auto mt-10 block h-1 w-24 rounded-full bg-gradient-to-r ${color}`} />
      </div>
    </HeroShell>
  );
}

/* ---------------- Service: glowing icon + when-to-see list ---------------- */
export function ServiceHero({ crumbs, x, deptName, appt }: { crumbs: { name: string; href: string }[]; x: Service; deptName: string; appt: string }) {
  const neuro = x.departmentSlug !== "orthopedic-care";
  const glow = neuro ? "rgba(47,123,255,0.4)" : "rgba(41,148,71,0.4)";
  const img = x.departmentSlug === "orthopedic-care" ? (/spine|back/i.test(x.name) ? "/images/3d/spine.webp" : "/images/3d/knee.webp") : x.departmentSlug === "rehabilitation" ? "/images/3d/spine.webp" : "/images/3d/brain-front.webp";
  return (
    <HeroShell>
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `radial-gradient(ellipse 45% 65% at 80% 45%, ${glow}, transparent 65%), radial-gradient(ellipse 35% 45% at 5% 5%, rgba(240,138,28,0.15), transparent 70%)` }} />
      <div aria-hidden className="pointer-events-none absolute top-1/2 right-[6%] -z-10 hidden h-[420px] w-[360px] -translate-y-1/2 opacity-25 lg:block [mask-image:radial-gradient(closest-side,black,transparent)]"><Image src={img} alt="" fill sizes="360px" className="object-contain" /></div>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <HeroCrumbs items={crumbs} />
          <div className="vh-rise mt-6 flex items-center gap-3">
            <span className="inline-flex rounded-xl bg-white p-1"><BrandMark brand={neuro ? "neuro" : "ortho"} sizes="36px" className="h-8 w-9" /></span>
            <span className={`text-xs font-bold tracking-[0.22em] uppercase ${neuro ? "text-[#8fc4ff]" : "text-[#8fe3a1]"}`}>{deptName}</span>
          </div>
          <h1 className="vh-rise mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] sm:text-6xl" style={{ ["--d" as string]: "120ms" }}>{x.name}</h1>
          <p className="vh-rise mt-5 max-w-xl text-lg text-white/70" style={{ ["--d" as string]: "200ms" }}>{x.summary}</p>
          <HeroCtas appt={appt} className="mt-8" />
        </div>
        <div className="lg:col-span-5">
          <div className="vh-rise relative mx-auto mb-8 flex h-28 w-28 items-center justify-center" style={{ ["--d" as string]: "200ms" }}>
            <span aria-hidden className="vh-orbit absolute inset-0 rounded-full border border-dashed border-white/25" />
            <span aria-hidden className="absolute inset-3 rounded-full" style={{ background: `radial-gradient(circle, ${glow}, transparent 70%)` }} />
            <Icon name={x.icon} className="relative h-12 w-12 text-white" />
          </div>
          {x.whenToSee.length > 0 && (
            <div className="vh-rise border-l-2 border-white/15 pl-6" style={{ ["--d" as string]: "300ms" }}>
              <p className="text-xs font-bold tracking-[0.2em] text-saffron uppercase">When to see a doctor</p>
              <ul className="mt-4 space-y-3">
                {x.whenToSee.slice(0, 4).map((w) => <li key={w} className="flex gap-3 text-white/85"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />{w}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
      <InfoStrip />
    </HeroShell>
  );
}
