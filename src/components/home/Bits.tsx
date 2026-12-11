import type { ReactNode } from "react";

/** Section heading used across the redesigned homepage. */
export function SectionHead({
  id, eyebrow, title, intro, center, dark, accent = "#299447", children,
}: { id: string; eyebrow: string; title: ReactNode; intro?: ReactNode; center?: boolean; dark?: boolean; accent?: string; children?: ReactNode }) {
  return (
    <div className={`vh-reveal ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] uppercase ${dark ? "bg-white/10 text-white/80" : "bg-navy/5 text-navy/70"}`}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className={`mt-5 font-display text-[2.2rem] leading-[1.04] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem] ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{intro}</p>}
      {children}
    </div>
  );
}

/** Two rows of condition names sliding in opposite directions. */
export function ConditionsMarquee({ rows }: { rows: string[][] }) {
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-navy/6 bg-white py-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      {rows.map((row, r) => (
        <div key={r} className={`vh-marquee flex w-max gap-4 ${r ? "mt-4 [animation-direction:reverse]" : ""}`}>
          {[...row, ...row].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-4 font-display text-2xl font-bold tracking-tight whitespace-nowrap text-navy/80 sm:text-3xl">
              {t}<span className={`h-2.5 w-2.5 rounded-full ${r ? "bg-purple" : "bg-green"}`} />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Cards that stack on top of each other as you scroll (position: sticky). */
export function StackCards({ items }: { items: { title: string; text: string }[] }) {
  const bg = ["bg-white", "bg-green-50", "bg-purple-50", "bg-teal-50", "bg-saffron-50"];
  return (
    <ol className="relative space-y-6">
      {items.map((w, i) => (
        <li key={w.title} className={`sticky rounded-[2rem] p-8 shadow-[0_-20px_50px_-30px_rgba(11,36,66,0.35)] ring-1 ring-navy/8 sm:p-10 ${bg[i % bg.length]}`} style={{ top: `${110 + i * 22}px` }}>
          <div className="flex items-start gap-6">
            <span className="font-display text-5xl font-extrabold text-navy/15 sm:text-6xl">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{w.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{w.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
