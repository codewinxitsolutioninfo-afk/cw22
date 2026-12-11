export function Section({
  id, children, className = "", tone = "white",
}: { id?: string; children: React.ReactNode; className?: string; tone?: "white" | "mist" | "navy" }) {
  const bg = tone === "mist" ? "bg-mist" : tone === "navy" ? "bg-navy text-white" : "bg-white";
  return (
    <section id={id} className={`${bg} py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function Heading({
  eyebrow, title, intro, center, as: As = "h2", accent = "teal",
}: { eyebrow?: string; title: string; intro?: string; center?: boolean; as?: "h1" | "h2"; accent?: "teal" | "green" | "purple" }) {
  const color = accent === "green" ? "text-green" : accent === "purple" ? "text-purple" : "text-teal";
  return (
    <div className={`vh-reveal mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`mb-4 inline-flex items-center gap-2 rounded-full bg-navy/5 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] uppercase ${color}`}><span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />{eyebrow}</p>}
      <As className="font-display text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.6rem]">{title}</As>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
