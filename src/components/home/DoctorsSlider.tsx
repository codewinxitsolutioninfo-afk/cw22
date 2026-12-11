"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import type { DoctorWithDept } from "@/lib/data";
import { real } from "@/lib/site";
import { BrandMark, type BrandKey } from "@/components/site/BrandLogos";

const TONE: Record<string, { brand: BrandKey; text: string; grad: string; line: string; dot: string; appt: string }> = {
  "orthopedic-care": { brand: "ortho", text: "text-green", grad: "from-green via-[#1f8a64] to-saffron", line: "from-green to-saffron", dot: "bg-green", appt: "Orthopedic & Joint Care" },
  "paediatric-neurology": { brand: "neuro", text: "text-purple", grad: "from-purple via-[#8b3fb0] to-magenta", line: "from-purple to-magenta", dot: "bg-purple", appt: "Paediatric Neurology" },
  rehabilitation: { brand: "neuro", text: "text-teal", grad: "from-teal to-green", line: "from-teal to-green", dot: "bg-teal", appt: "Rehabilitation" },
};

const initials = (name: string) => name.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("");
const kind = (q: string) => (/^MBBS/.test(q) ? "Degree" : /^(MS|MD|DNB|DM|MCh)\b/.test(q) ? "Post-graduate" : /Fellowship/i.test(q) ? "Fellowship" : "Training");

/**
 * Doctor directory as a slider: one specialist per slide, switched by the logo tabs, arrows or a swipe.
 * Shows only directory facts allowed by the NMC guidelines: name, qualifications, specialty, registration.
 */
export function DoctorsSlider({ doctors }: { doctors: DoctorWithDept[] }) {
  const [[idx, dir], setState] = useState<[number, number]>([0, 1]);
  const reduce = useReducedMotion();
  const go = (n: number) => setState(([i]) => [(n + doctors.length) % doctors.length, n > i ? 1 : -1]);
  const d = doctors[idx];
  const t = TONE[d.departmentSlug] ?? TONE["orthopedic-care"];
  const full = `${d.honorific ?? ""} ${d.name}`.trim();

  return (
    <div>
      {/* Logo tabs */}
      <div role="tablist" aria-label="Choose a specialist" className="flex flex-wrap items-end gap-x-10 gap-y-4 border-b border-navy/10">
        {doctors.map((doc, i) => {
          const dt = TONE[doc.departmentSlug] ?? TONE["orthopedic-care"];
          const on = i === idx;
          return (
            <button key={doc.slug} role="tab" aria-selected={on} aria-controls="doctor-slide" onClick={() => go(i)}
              className={`group relative flex items-center gap-3 pb-4 text-left transition-opacity ${on ? "opacity-100" : "opacity-55 hover:opacity-90"}`}>
              <BrandMark brand={dt.brand} sizes="56px" className="h-12 w-14 transition-transform duration-500 group-hover:scale-110" />
              <span>
                <span className="block font-display text-lg font-extrabold text-navy">{`${doc.honorific ?? ""} ${doc.name}`.trim()}</span>
                <span className={`block text-xs font-bold tracking-[0.14em] uppercase ${dt.text}`}>{doc.department?.name}</span>
              </span>
              {on && <motion.span layoutId="doc-tab" className={`absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-gradient-to-r ${dt.line}`} />}
            </button>
          );
        })}
        <div className="ml-auto hidden gap-2 pb-4 sm:flex">
          <button type="button" onClick={() => go(idx - 1)} aria-label="Previous specialist" className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy ring-1 ring-navy/15 transition hover:bg-navy hover:text-white"><ArrowLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => go(idx + 1)} aria-label="Next specialist" className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy ring-1 ring-navy/15 transition hover:bg-navy hover:text-white"><ArrowRight className="h-5 w-5" /></button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.article
            key={d.slug}
            id="doctor-slide"
            role="tabpanel"
            custom={dir}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => { if (info.offset.x < -70) go(idx + 1); else if (info.offset.x > 70) go(idx - 1); }}
            className="grid cursor-grab items-center gap-10 py-12 active:cursor-grabbing lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
          >
            {/* Monogram with the department logo behind it */}
            <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center">
              <div aria-hidden className={`absolute inset-6 rounded-full bg-gradient-to-br ${t.grad} opacity-15 blur-3xl`} />
              <div aria-hidden className="vh-orbit absolute inset-0 rounded-full border border-dashed border-navy/15" />
              <BrandMark brand={t.brand} sizes="360px" className="absolute inset-10 h-[calc(100%-5rem)] w-[calc(100%-5rem)] opacity-[0.12]" />
              <span className={`relative bg-gradient-to-br ${t.grad} bg-clip-text font-display text-[8rem] leading-none font-extrabold tracking-tighter text-transparent sm:text-[10rem]`} aria-hidden>{initials(d.name)}</span>
            </div>

            <div>
              <p className={`text-xs font-bold tracking-[0.2em] uppercase ${t.text}`}>{d.role}</p>
              <h3 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl">{full}</h3>

              {/* Qualifications on a line, no boxes */}
              <ol className="relative mt-9 grid gap-6 sm:grid-cols-3">
                <span aria-hidden className={`absolute top-[7px] right-0 left-0 hidden h-0.5 bg-gradient-to-r ${t.line} opacity-40 sm:block`} />
                {d.qualifications.map((q) => (
                  <li key={q} className="relative pl-6 sm:pt-7 sm:pl-0">
                    <span aria-hidden className={`absolute top-0.5 left-0 h-4 w-4 rounded-full border-[3px] border-white ${t.dot} shadow-[0_0_0_4px_rgba(11,36,66,0.06)]`} />
                    <span className="block text-[10px] font-bold tracking-[0.18em] text-navy/45 uppercase">{kind(q)}</span>
                    <span className="mt-1 block leading-snug font-semibold text-navy">{q}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-9 text-[15px] leading-relaxed text-muted">
                <span className="font-bold text-navy">Areas of work: </span>
                {d.specialInterests.join(" · ")}
              </p>

              <p className="mt-4 text-sm text-muted">
                <span className="font-bold text-navy">Medical registration: </span>
                {real(d.registrationNo) ? d.registrationNo : <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs text-amber-800 ring-1 ring-amber-200" title="Placeholder: to be supplied by the hospital">[Registration no. to be added]</span>}
              </p>
              {d.verified && <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-muted"><BadgeCheck className="h-4 w-4 text-green" aria-hidden /> Details as listed by the hospital</p>}

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link href={`/book-appointment?department=${encodeURIComponent(t.appt)}`} className={`rounded-full bg-gradient-to-r ${t.grad} px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5`}>Request appointment</Link>
                <Link href={`/doctors/${d.slug}`} className="group inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                  <span className="border-b-2 border-navy/20 pb-0.5 transition group-hover:border-navy">Full profile</span>
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2" aria-hidden>
        {doctors.map((doc, i) => <span key={doc.slug} className={`h-1.5 rounded-full transition-all duration-500 ${i === idx ? `w-10 bg-gradient-to-r ${t.line}` : "w-3 bg-navy/15"}`} />)}
      </div>
    </div>
  );
}
