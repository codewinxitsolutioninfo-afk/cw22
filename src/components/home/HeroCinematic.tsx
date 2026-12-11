"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarCheck, Clock, MapPin, Phone } from "lucide-react";
import { heroVideo } from "@/data/media";

const WORDS = ["bones & joints", "the growing brain", "fractures & injuries", "childhood epilepsy", "the spine", "child development"];
const NEURO = new Set(["the growing brain", "childhood epilepsy", "child development"]);

/** Real, retouched photographs of the centre (see src/data/gallery.ts). */
const SLIDES = [
  { src: "/images/gallery/consultation-room-1.webp", caption: "Consultation room", pos: "60% 50%" },
  { src: "/images/gallery/clinic-entrance.webp", caption: "Clinic entrance, Sawe Wadi", pos: "70% 40%" },
  { src: "/images/gallery/waiting-area.webp", caption: "Waiting area", pos: "50% 60%" },
];

const DOCTORS = [
  { name: "Dr. Nanasaheb Bhosale", role: "Orthopaedic Surgeon", quals: "MBBS · MS Orthopaedics · Fellowship in Sports Medicine & Joint Replacement", href: "/doctors/dr-nanasaheb-bhosale", dot: "bg-green" },
  { name: "Dr. Pranita N. Bhosale", role: "Paediatric Neurologist", quals: "MBBS · MD Paediatrics · Fellowship in Paediatric Neurology & Epilepsy", href: "/doctors/dr-pranita-bhosale", dot: "bg-purple" },
];

function RotatingWord() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative inline-grid h-[1.15em] overflow-hidden align-bottom">
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap">childhood epilepsy</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`col-start-1 row-start-1 whitespace-nowrap ${NEURO.has(WORDS[i]) ? "bg-gradient-to-r from-[#6fb2ff] via-[#a78bff] to-[#ff5c7a] bg-clip-text pb-[0.08em] text-transparent" : "text-[#8fe3a1]"}`}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Homepage hero: the centre's own photographs as a slow cross-fading background (or a video, if set in
 * src/data/media.ts), a navy gradient for legibility, doctor credentials and a quick-info bar.
 */
export function HeroCinematic({ phone, tel, address, hours }: { phone: string; tel?: string; address: string; hours: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  useEffect(() => {
    if (reduce || heroVideo.src) return;
    const t = setInterval(() => setSlide((n) => (n + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section ref={ref} aria-labelledby="hero-heading" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-white">
      <motion.div style={{ y: yBg }} className="absolute inset-0 -z-10">
        {heroVideo.src ? (
          <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={heroVideo.poster ?? undefined}>
            {heroVideo.webm && <source src={heroVideo.webm} type="video/webm" />}
            <source src={heroVideo.src} type="video/mp4" />
          </video>
        ) : (
          SLIDES.map((s, i) => (
            <div key={s.src} className="absolute inset-0 transition-opacity duration-[1600ms] ease-out" style={{ opacity: i === slide ? 1 : 0 }} aria-hidden>
              <Image src={s.src} alt="" fill priority={i === 0} sizes="100vw" className={`object-cover ${!reduce && i === slide ? "vh-kenburns" : ""}`} style={{ objectPosition: s.pos }} />
            </div>
          ))
        )}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(6,21,40,0.95)_0%,rgba(6,21,40,0.8)_38%,rgba(6,21,40,0.25)_68%,rgba(6,21,40,0.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night to-transparent" />
      </motion.div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 pt-36 pb-8 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">
        <div>
          <p className="vh-rise inline-flex items-center gap-3 text-[12px] font-bold tracking-[0.22em] text-white/70 uppercase">
            <span className="h-px w-10 bg-saffron" aria-hidden /> Ortho · Child Neuro Care · Rehabilitation
          </p>
          <h1 id="hero-heading" className="mt-6 font-display text-[2.6rem] leading-[1.03] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[4.4rem]">
            <span className="vh-rise block" style={{ ["--d" as string]: "100ms" }}>Specialist care for</span>
            <span className="vh-rise block" style={{ ["--d" as string]: "220ms" }}><RotatingWord /></span>
          </h1>
          <p className="vh-rise mt-6 max-w-xl text-lg leading-relaxed text-white/75" style={{ ["--d" as string]: "340ms" }}>
            Orthopedic &amp; joint care, paediatric neurology, epilepsy care with EEG, and child neuro rehabilitation, under one roof in Sawe Wadi, Latur.
          </p>
          <div className="vh-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "460ms" }}>
            <Link href="/book-appointment" className="vh-sheen group inline-flex items-center justify-center gap-2.5 rounded-full bg-green px-7 py-4 font-bold text-white shadow-[0_20px_40px_-18px_rgba(41,148,71,0.9)] transition hover:-translate-y-0.5 hover:bg-[#23813d]">
              <CalendarCheck className="h-5 w-5" aria-hidden /> Request an appointment
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link href="/gallery" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-navy">
              Look inside the centre
            </Link>
          </div>
        </div>

        {heroVideo.src ? <p className="hidden self-end pb-4 text-right text-[11px] text-white/40 lg:block">{heroVideo.label}</p> : (
        <ul className="hidden space-y-3 lg:block">
          {DOCTORS.map((d, i) => (
            <li key={d.name} className="vh-rise" style={{ ["--d" as string]: `${520 + i * 120}ms` }}>
              <Link href={d.href} className="group block rounded-2xl border border-white/12 bg-night/55 p-5 backdrop-blur-md transition hover:border-white/30 hover:bg-night/70">
                <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-white/55 uppercase"><span className={`h-2 w-2 rounded-full ${d.dot}`} aria-hidden />{d.role}</span>
                <span className="mt-2 flex items-center gap-2 font-display text-xl font-bold">{d.name}<BadgeCheck className="h-4 w-4 text-[#8fe3a1]" aria-hidden /></span>
                <span className="mt-1 block text-sm leading-snug text-white/65">{d.quals}</span>
              </Link>
            </li>
          ))}
          <li className="vh-rise pt-1 text-right text-[11px] text-white/45" style={{ ["--d" as string]: "800ms" }}>
            {SLIDES[slide].caption} · photographs of the centre
          </li>
        </ul>
        )}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <dl className="vh-rise grid border-t border-white/15 text-white sm:grid-cols-3" style={{ ["--d" as string]: "650ms" }}>
          <div className="flex items-center gap-4 py-5 sm:pr-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green/20 text-[#8fe3a1] ring-1 ring-green/40"><Phone className="h-5 w-5" aria-hidden /></span>
            <div><dt className="text-[11px] font-bold tracking-[0.16em] text-white/50 uppercase">Call for appointment</dt><dd className="font-display text-lg font-bold">{tel ? <a href={tel} className="hover:text-[#8fe3a1]">{phone}</a> : phone}</dd></div>
          </div>
          <div className="flex items-center gap-4 border-t border-white/10 py-5 sm:border-t-0 sm:border-l sm:border-white/15 sm:pl-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple/25 text-[#d7b8ff] ring-1 ring-purple/50"><MapPin className="h-5 w-5" aria-hidden /></span>
            <div><dt className="text-[11px] font-bold tracking-[0.16em] text-white/50 uppercase">Visit</dt><dd className="text-sm leading-snug font-semibold">{address}</dd></div>
          </div>
          <div className="flex items-center gap-4 border-t border-white/10 py-5 sm:border-t-0 sm:border-l sm:border-white/15 sm:pl-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron/20 text-[#ffc078] ring-1 ring-saffron/40"><Clock className="h-5 w-5" aria-hidden /></span>
            <div><dt className="text-[11px] font-bold tracking-[0.16em] text-white/50 uppercase">Timings</dt><dd className="text-sm leading-snug font-semibold">{hours}</dd></div>
          </div>
        </dl>
        {!heroVideo.src && (
          <div className="mt-4 flex justify-center gap-2" aria-hidden>
            {SLIDES.map((s, i) => <span key={s.src} className={`h-1 rounded-full transition-all duration-500 ${i === slide ? "w-8 bg-white" : "w-3 bg-white/35"}`} />)}
          </div>
        )}
      </div>
    </section>
  );
}
