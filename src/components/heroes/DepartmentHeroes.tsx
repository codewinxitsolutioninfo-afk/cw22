import Image from "next/image";
import { BrandMark } from "@/components/site/BrandLogos";
import { Eyebrow, HeroCrumbs, HeroCtas, HeroShell, InfoStrip } from "./shared";

type Props = { title: string; intro: string; crumbs: { name: string; href: string }[]; items: string[]; doctor?: string; appt: string };

/* ---------------- Orthopedic: knee with anatomy call-outs + services ticker ---------------- */
const KNEE_LABELS = [
  { t: "Femur", x: 34, y: 18, side: "l" },
  { t: "Patella (kneecap)", x: 74, y: 44, side: "r" },
  { t: "Knee joint", x: 40, y: 50, side: "l" },
  { t: "Tibia", x: 58, y: 74, side: "r" },
  { t: "Fibula", x: 14, y: 76, side: "l" },
] as const;

export function OrthoHero({ title, intro, crumbs, items, doctor, appt }: Props) {
  return (
    <HeroShell>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_70%_at_75%_45%,rgba(41,148,71,0.32),transparent_65%),radial-gradient(ellipse_40%_50%_at_10%_10%,rgba(240,138,28,0.18),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(126,224,143,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(126,224,143,.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_80%_at_72%_50%,black,transparent)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
        <div className="lg:col-span-6">
          <HeroCrumbs items={crumbs} />
          <div className="vh-rise mt-6 flex items-center gap-3"><span className="rounded-2xl bg-white p-1.5"><BrandMark brand="ortho" sizes="48px" className="h-10 w-10" /></span><Eyebrow className="!mt-0 text-[#8fe3a1]">Department</Eyebrow></div>
          <h1 className="vh-rise mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] sm:text-6xl" style={{ ["--d" as string]: "120ms" }}>{title}</h1>
          <p className="vh-rise mt-5 max-w-xl text-lg leading-relaxed text-white/70" style={{ ["--d" as string]: "200ms" }}>{intro}</p>
          {doctor && <p className="vh-rise mt-4 text-sm font-semibold text-[#8fe3a1]" style={{ ["--d" as string]: "240ms" }}>Led by {doctor}</p>}
          <HeroCtas appt={appt} className="mt-8" />
        </div>
        <div className="relative mx-auto h-[440px] w-full max-w-[460px] lg:col-span-6 lg:h-[520px]">
          <div aria-hidden className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(126,224,143,0.22),transparent_65%)] blur-2xl" />
          <div className="vh-rise absolute inset-y-0 left-1/2 w-[46%] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]" style={{ ["--d" as string]: "200ms" }}>
            <Image src="/images/3d/knee.webp" alt="3D anatomical illustration of the knee joint" fill priority sizes="220px" className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.55)]" />
          </div>
          {/* call-outs (positions relative to the knee render) */}
          <div className="absolute inset-y-0 left-1/2 w-[46%] -translate-x-1/2">
            {KNEE_LABELS.map((l, i) => (
              <div key={l.t} className="vh-rise absolute" style={{ left: `${l.x}%`, top: `${l.y}%`, ["--d" as string]: `${500 + i * 140}ms` }}>
                <span className="vh-ping-soft absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full bg-[#7ee08f]" />
                <span className="absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full border-2 border-night bg-[#7ee08f]" />
                <span className={`absolute top-0 h-px w-[min(18vw,150px)] bg-gradient-to-r ${l.side === "l" ? "right-1.5 from-transparent to-[#7ee08f]/70" : "left-1.5 from-[#7ee08f]/70 to-transparent"}`} />
                <span className={`absolute -top-3 text-[11px] font-bold tracking-[0.14em] whitespace-nowrap text-white/85 uppercase ${l.side === "l" ? "right-[min(18vw,150px)] pr-2" : "left-[min(18vw,150px)] pl-2"}`}>{l.t}</span>
              </div>
            ))}
          </div>
          <p className="absolute right-0 bottom-0 text-[10px] text-white/35">3D anatomical illustration · BodyParts3D (CC BY-SA)</p>
        </div>
      </div>
      {/* services ticker */}
      <div className="relative overflow-hidden border-t border-white/10 py-4" aria-label="Orthopedic services">
        <div className="vh-marquee flex w-max gap-10 pr-10 font-display text-lg font-bold whitespace-nowrap text-white/40">
          {[...items, ...items].map((t, i) => <span key={i} className="flex items-center gap-10">{t}<span aria-hidden className="text-[#7ee08f]">✦</span></span>)}
        </div>
      </div>
      <InfoStrip />
    </HeroShell>
  );
}

/* ---------------- Paediatric neurology: brain with lobe labels + live EEG trace ---------------- */
const LOBES = [
  { t: "Frontal lobe", x: 14, y: 22 },
  { t: "Parietal lobe", x: 60, y: 6 },
  { t: "Occipital lobe", x: 92, y: 42 },
  { t: "Temporal lobe", x: 30, y: 62 },
  { t: "Cerebellum", x: 76, y: 80 },
  { t: "Brainstem", x: 44, y: 94 },
];
const EEG = "M0 40 L40 40 L48 30 L56 52 L64 24 L72 46 L80 40 L120 40 L126 36 L132 44 L138 40 L180 40 L186 10 L194 70 L202 20 L210 56 L218 40 L260 40 L266 34 L272 46 L278 40 L320 40";

export function NeuroHero({ title, intro, crumbs, items, doctor, appt }: Props) {
  return (
    <HeroShell className="bg-[#040b1c]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_60%_at_70%_45%,rgba(47,123,255,0.38),transparent_65%),radial-gradient(ellipse_30%_35%_at_82%_70%,rgba(255,59,92,0.2),transparent_70%),radial-gradient(ellipse_40%_50%_at_8%_10%,rgba(109,50,168,0.4),transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-12 pb-6 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <HeroCrumbs items={crumbs} />
          <div className="vh-rise mt-6 flex items-center gap-3"><span className="rounded-2xl bg-white p-1.5"><BrandMark brand="neuro" sizes="48px" className="h-9 w-11" /></span><Eyebrow className="!mt-0 text-[#ff8197]">Department</Eyebrow></div>
          <h1 className="vh-rise mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] sm:text-[3.4rem]" style={{ ["--d" as string]: "120ms" }}>{title}</h1>
          <p className="vh-rise mt-5 text-lg leading-relaxed text-white/70" style={{ ["--d" as string]: "200ms" }}>{intro}</p>
          {doctor && <p className="vh-rise mt-4 text-sm font-semibold text-[#8fc4ff]" style={{ ["--d" as string]: "240ms" }}>Led by {doctor}</p>}
          <HeroCtas appt={appt} className="mt-8" />
        </div>
        <div className="relative mx-auto aspect-[1.15] w-full max-w-[640px] lg:col-span-7">
          <div aria-hidden className="vh-orbit absolute inset-[2%] rounded-full border border-dashed border-[#8fc4ff]/15" />
          <div className="vh-float absolute inset-[8%]"><Image src="/images/3d/brain-side.webp" alt="3D anatomical illustration of the human brain" fill priority sizes="600px" className="object-contain drop-shadow-[0_30px_70px_rgba(47,123,255,0.45)]" /></div>
          <div className="absolute inset-[8%]">
            {LOBES.map((l, i) => (
              <span key={l.t} className="vh-rise absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${l.x}%`, top: `${l.y}%`, ["--d" as string]: `${450 + i * 120}ms` }}>
                <span className="flex items-center gap-2 rounded-full border border-white/15 bg-[#040b1c]/70 px-3 py-1 text-[11px] font-bold tracking-wider whitespace-nowrap text-white/85 uppercase backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff3b5c] shadow-[0_0_8px_#ff3b5c]" />{l.t}
                </span>
              </span>
            ))}
          </div>
          <p className="absolute right-0 bottom-0 text-[10px] text-white/35">3D anatomical illustration · BodyParts3D (CC BY-SA)</p>
        </div>
      </div>
      {/* live EEG trace + conditions */}
      <div className="relative">
        <div className="relative h-16 overflow-hidden" aria-hidden>
          <svg className="vh-eeg absolute inset-y-0 left-0 h-full w-[200%]" viewBox="0 0 640 80" preserveAspectRatio="none">
            <defs><linearGradient id="eegG" x1="0" x2="1"><stop offset="0" stopColor="#6fb2ff" /><stop offset=".5" stopColor="#a78bff" /><stop offset="1" stopColor="#ff5c7a" /></linearGradient></defs>
            <path d={EEG} stroke="url(#eegG)" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke" />
            <path d={EEG} transform="translate(320 0)" stroke="url(#eegG)" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-6 gap-y-2 px-4 pb-6 text-sm text-white/55 sm:px-6 lg:px-8">
          {items.map((t) => <li key={t} className="flex items-center gap-2"><span aria-hidden className="h-1 w-1 rounded-full bg-[#ff5c7a]" />{t}</li>)}
        </ul>
      </div>
      <InfoStrip />
    </HeroShell>
  );
}

/* ---------------- Rehabilitation: light hero with an animated recovery path ---------------- */
const STEPS = [
  { t: "Assessment", d: "The child is assessed with the paediatric neurologist." },
  { t: "Therapy plan", d: "Goals are set with the family." },
  { t: "Regular sessions", d: "Therapy in the rehabilitation area." },
  { t: "Review", d: "Progress is reviewed and the plan adjusted." },
];

export function RehabHero({ title, intro, crumbs, appt }: Props) {
  return (
    <HeroShell dark={false} className="bg-gradient-to-br from-teal-50 via-white to-purple-50">
      <div aria-hidden className="absolute -top-20 -right-20 -z-10 h-[520px] w-[520px] rounded-full bg-teal/15 blur-3xl" />
      <div aria-hidden className="absolute bottom-0 left-0 -z-10 h-[360px] w-[360px] rounded-full bg-purple/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div>
          <HeroCrumbs items={crumbs} dark={false} />
          <div className="mt-6"><Eyebrow className="text-teal">Department</Eyebrow></div>
          <h1 className="vh-rise mt-4 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] text-navy sm:text-6xl" style={{ ["--d" as string]: "120ms" }}>{title}</h1>
          <p className="vh-rise mt-5 max-w-xl text-lg leading-relaxed text-muted" style={{ ["--d" as string]: "200ms" }}>{intro}</p>
          <HeroCtas dark={false} appt={appt} className="mt-8" />
        </div>
        <div className="relative">
          <p className="mb-6 text-xs font-bold tracking-[0.22em] text-teal uppercase">How therapy is planned</p>
          <ol className="relative space-y-7 pl-14">
            <span aria-hidden className="absolute top-2 bottom-2 left-[19px] w-0.5 rounded-full bg-teal/15" />
            <span aria-hidden className="vh-grow-y absolute top-2 left-[19px] w-0.5 rounded-full bg-gradient-to-b from-teal via-green to-purple" />
            {STEPS.map((st, i) => (
              <li key={st.t} className="vh-rise relative" style={{ ["--d" as string]: `${300 + i * 220}ms` }}>
                <span className="absolute top-0 -left-14 flex h-10 w-10 items-center justify-center rounded-full bg-white font-display text-sm font-extrabold text-teal shadow-[0_8px_20px_-8px_rgba(19,166,160,0.6)] ring-2 ring-teal/30">{i + 1}</span>
                <p className="font-display text-xl font-extrabold text-navy">{st.t}</p>
                <p className="text-muted">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <InfoStrip dark={false} />
    </HeroShell>
  );
}
