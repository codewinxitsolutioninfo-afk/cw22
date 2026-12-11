import Image from "next/image";

/** Original medical illustrations used until the hospital supplies its own photographs. */

export function OrthoIllustration({ className, fit = "slice" }: { className?: string; fit?: "slice" | "meet" }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio={`xMidYMid ${fit}`} role="img" aria-label="Illustration of a healthy knee joint" className={className}>
      <defs>
        <linearGradient id="og-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eaf6ee" /><stop offset="1" stopColor="#f5f9f7" /></linearGradient>
        <radialGradient id="og-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#299447" stopOpacity="0.55" /><stop offset="1" stopColor="#299447" stopOpacity="0" /></radialGradient>
        <linearGradient id="og-bone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e6ecf2" /></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#og-bg)" />
      <circle cx="320" cy="60" r="70" fill="#299447" opacity="0.07" />
      <circle cx="70" cy="250" r="60" fill="#102c4a" opacity="0.05" />
      <path d="M95 210 A115 115 0 0 1 305 120" fill="none" stroke="#299447" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 14" opacity="0.6" />
      <path d="M40 150 h50 l12 -22 l16 44 l12 -22 h40" fill="none" stroke="#299447" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      <ellipse cx="200" cy="208" rx="62" ry="22" fill="url(#og-glow)" />
      {/* Femur */}
      <path d="M178 0 h44 v118 c0 20 24 26 24 50 c0 18 -14 30 -32 28 c-8 -1 -12 -7 -14 -7 c-2 0 -6 6 -14 7 c-18 2 -32 -10 -32 -28 c0 -24 24 -30 24 -50 z" fill="url(#og-bone)" stroke="#102c4a" strokeWidth="5" strokeLinejoin="round" />
      {/* Patella */}
      <ellipse cx="252" cy="172" rx="11" ry="17" fill="#ffffff" stroke="#102c4a" strokeWidth="4" />
      {/* Cartilage */}
      <path d="M160 206 q40 10 80 0" fill="none" stroke="#299447" strokeWidth="5" strokeLinecap="round" />
      {/* Tibia */}
      <path d="M150 220 c14 -6 32 -4 50 0 c18 -4 36 -6 50 0 c8 4 4 16 -8 20 c-10 4 -14 10 -14 20 v40 h-56 v-40 c0 -10 -4 -16 -14 -20 c-12 -4 -16 -16 -8 -20 z" fill="url(#og-bone)" stroke="#102c4a" strokeWidth="5" strokeLinejoin="round" />
      <g fill="#299447">
        <circle cx="320" cy="200" r="5" /><circle cx="340" cy="178" r="3.5" /><circle cx="300" cy="226" r="3" />
      </g>
    </svg>
  );
}

export function NeuroIllustration({ className, fit = "slice" }: { className?: string; fit?: "slice" | "meet" }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio={`xMidYMid ${fit}`} role="img" aria-label="Illustration of a child's brain and developmental building blocks" className={className}>
      <defs>
        <linearGradient id="ng-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6f7f6" /><stop offset="1" stopColor="#f2edf8" /></linearGradient>
        <linearGradient id="ng-brain" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#eef8f8" /></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ng-bg)" />
      <circle cx="70" cy="60" r="60" fill="#7653a8" opacity="0.07" />
      <circle cx="340" cy="250" r="70" fill="#13a6a0" opacity="0.08" />
      <g transform="translate(-10 0)">
        <path d="M200 70 C185 48 150 48 140 70 C115 66 98 90 108 112 C88 124 92 156 116 162 C116 186 144 198 166 188 C176 204 198 204 200 190 C202 204 224 204 234 188 C256 198 284 186 284 162 C308 156 312 124 292 112 C302 90 285 66 260 70 C250 48 215 48 200 70 Z" fill="url(#ng-brain)" stroke="#13a6a0" strokeWidth="5" strokeLinejoin="round" />
        <path d="M200 72 V188" stroke="#13a6a0" strokeWidth="3" strokeDasharray="4 6" />
        <g stroke="#7653a8" strokeWidth="2.5" opacity="0.8" fill="none">
          <path d="M140 100 L170 120 L150 150 M170 120 L190 105" />
          <path d="M260 100 L230 125 L255 150 M230 125 L212 108" />
          <path d="M150 150 L180 165 M255 150 L222 168" />
        </g>
        <g fill="#7653a8"><circle cx="140" cy="100" r="6" /><circle cx="170" cy="120" r="7" /><circle cx="150" cy="150" r="6" /><circle cx="190" cy="105" r="5" /><circle cx="180" cy="165" r="5" /></g>
        <g fill="#13a6a0"><circle cx="260" cy="100" r="6" /><circle cx="230" cy="125" r="7" /><circle cx="255" cy="150" r="6" /><circle cx="212" cy="108" r="5" /><circle cx="222" cy="168" r="5" /></g>
      </g>
      {/* Building blocks: child development */}
      <g fontFamily="ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="26" textAnchor="middle">
        <rect x="286" y="206" width="46" height="46" rx="9" fill="#13a6a0" /><text x="309" y="238" fill="#fff">A</text>
        <rect x="336" y="206" width="46" height="46" rx="9" fill="#7653a8" /><text x="359" y="238" fill="#fff">B</text>
        <rect x="311" y="156" width="46" height="46" rx="9" fill="#f5a524" /><text x="334" y="188" fill="#fff">C</text>
      </g>
      <path d="M40 238 l8 -16 l8 16 l-16 -10 h16 z" fill="#f5a524" opacity="0.9" />
      <path d="M70 200 l5 -10 l5 10 l-10 -6 h10 z" fill="#7653a8" opacity="0.7" />
    </svg>
  );
}

export function RehabIllustration({ className, fit = "slice" }: { className?: string; fit?: "slice" | "meet" }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio={`xMidYMid ${fit}`} role="img" aria-label="Illustration of rehabilitation and recovery progress" className={className}>
      <defs><linearGradient id="rg-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eaf6ee" /><stop offset="0.5" stopColor="#e6f7f6" /><stop offset="1" stopColor="#f2edf8" /></linearGradient></defs>
      <rect width="400" height="300" fill="url(#rg-bg)" />
      <path d="M50 240 C120 230 150 160 200 150 S300 80 350 60" fill="none" stroke="#13a6a0" strokeWidth="8" strokeLinecap="round" />
      <g fill="#ffffff" stroke="#102c4a" strokeWidth="4">
        <circle cx="50" cy="240" r="14" /><circle cx="200" cy="150" r="14" /><circle cx="350" cy="60" r="16" />
      </g>
      <circle cx="350" cy="60" r="7" fill="#299447" />
      <g fill="#102c4a" opacity="0.85">
        <rect x="80" y="250" width="24" height="30" rx="4" /><rect x="120" y="230" width="24" height="50" rx="4" /><rect x="160" y="205" width="24" height="75" rx="4" />
      </g>
      <g fill="#7653a8"><rect x="230" y="190" width="24" height="90" rx="4" opacity="0.8" /><rect x="270" y="160" width="24" height="120" rx="4" opacity="0.8" /></g>
      <rect x="310" y="130" width="24" height="150" rx="4" fill="#299447" />
    </svg>
  );
}

/** Shows a real photo if one is configured in src/data/hospital.ts, otherwise the illustration. */
export function DeptVisual({ kind, photo, className = "", sizes = "(min-width:1024px) 600px, 100vw", priority }: { kind: "orthopedic-care" | "paediatric-neurology" | "rehabilitation"; photo?: string | null; className?: string; sizes?: string; priority?: boolean }) {
  if (photo) {
    const alt = kind === "orthopedic-care" ? "Orthopedic & Joint Care at Vighnaharta Ortho & Neurocare, Latur" : kind === "paediatric-neurology" ? "Paediatric Neurology at Vighnaharta Ortho & Neurocare, Latur" : "Rehabilitation at Vighnaharta Ortho & Neurocare, Latur";
    return <div className={`relative ${className}`}><Image src={photo} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" /></div>;
  }
  const C = kind === "orthopedic-care" ? OrthoIllustration : kind === "paediatric-neurology" ? NeuroIllustration : RehabIllustration;
  return <C className={`block h-full w-full ${className}`} />;
}
