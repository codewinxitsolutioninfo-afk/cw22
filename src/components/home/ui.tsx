import type { CSSProperties, ReactNode } from "react";

/** Consistent homepage section intro: eyebrow, one H2 and optional supporting copy. */
export function SectionIntro({
  id, eyebrow, title, intro, center, accent = "teal", className = "", children,
}: {
  id: string; eyebrow: string; title: ReactNode; intro?: ReactNode; center?: boolean;
  accent?: "teal" | "green" | "purple"; className?: string; children?: ReactNode;
}) {
  const color = accent === "green" ? "text-green" : accent === "purple" ? "text-purple" : "text-teal";
  const bar = accent === "green" ? "bg-green" : accent === "purple" ? "bg-purple" : "bg-teal";
  return (
    <div className={`vh-reveal ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <p className={`inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase ${color}`}>
        <span aria-hidden className={`h-px w-8 ${bar}`} />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 text-[2rem] leading-[1.12] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.6rem]">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
      {children}
    </div>
  );
}

/** Index-based delay for `.vh-stagger` children. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export const DEPT_TONE = {
  "orthopedic-care": { text: "text-green", bg: "bg-green", soft: "bg-green-50", ring: "ring-green/25", photo: "green" as const, iconHover: "group-hover:bg-green group-hover:text-white", label: "Orthopedic & Joint Care" },
  "paediatric-neurology": { text: "text-purple", bg: "bg-purple", soft: "bg-purple-50", ring: "ring-purple/25", photo: "neuro" as const, iconHover: "group-hover:bg-purple group-hover:text-white", label: "Paediatric Neurology" },
  rehabilitation: { text: "text-teal", bg: "bg-teal", soft: "bg-teal-50", ring: "ring-teal/25", photo: "teal" as const, iconHover: "group-hover:bg-teal group-hover:text-white", label: "Rehabilitation" },
};
export type DeptSlug = keyof typeof DEPT_TONE;
