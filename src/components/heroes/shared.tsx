import Link from "next/link";
import { CalendarCheck, Clock, MapPin, Phone } from "lucide-react";
import { hospital } from "@/data/hospital";
import { telHref } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

/** Outer wrapper for every inner-page hero: sits under the floating header and sets the tone. */
export function HeroShell({ dark = true, className = "", children }: { dark?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <section className={`relative isolate -mt-[124px] overflow-hidden pt-[124px] ${dark ? "grain bg-night text-white" : "bg-white text-navy"} ${className}`}>
      {children}
    </section>
  );
}

export function HeroCrumbs({ items, dark = true }: { items: { name: string; href: string }[]; dark?: boolean }) {
  return <div className="vh-rise"><Breadcrumbs items={items} dark={dark} /></div>;
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`vh-rise inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] uppercase ${className}`} style={{ ["--d" as string]: "60ms" }}>
      <span aria-hidden className="h-px w-8 bg-current" />{children}
    </p>
  );
}

export function HeroCtas({ dark = true, appt = "/book-appointment", className = "" }: { dark?: boolean; appt?: string; className?: string }) {
  const tel = telHref(hospital.phone);
  return (
    <div className={`vh-rise flex flex-wrap gap-3 ${className}`} style={{ ["--d" as string]: "280ms" }}>
      <Link href={appt} className="vh-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green via-[#1f8a64] to-purple px-6 py-3.5 text-sm font-bold text-white shadow-[0_16px_34px_-14px_rgba(109,50,168,0.8)] transition hover:-translate-y-0.5">
        <CalendarCheck className="h-4 w-4" aria-hidden /> Request appointment
      </Link>
      {tel && (
        <a href={tel} className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${dark ? "border border-white/20 text-white hover:bg-white hover:text-navy" : "text-navy ring-1 ring-navy/15 hover:bg-navy hover:text-white"}`}>
          <Phone className="h-4 w-4" aria-hidden /> {hospital.phone}
        </a>
      )}
    </div>
  );
}

/** Address · phone · timings line at the foot of a hero. */
export function InfoStrip({ dark = true }: { dark?: boolean }) {
  const s = hospital, tel = telHref(s.phone);
  return (
    <div className={`relative border-t ${dark ? "border-white/10 bg-night/40 text-white/70 backdrop-blur-sm" : "border-navy/8 bg-white/70 text-muted backdrop-blur-sm"}`}>
      <dl className="mx-auto grid max-w-7xl gap-x-8 gap-y-2 px-4 py-4 text-sm sm:grid-cols-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2"><dt className="sr-only">Address</dt><MapPin className="h-4 w-4 shrink-0 text-saffron" aria-hidden /><dd className="truncate">{s.address.line1}, {s.address.line2}, {s.address.city}</dd></div>
        <div className="flex items-center gap-2"><dt className="sr-only">Phone</dt><Phone className="h-4 w-4 shrink-0 text-saffron" aria-hidden /><dd>{tel ? <a href={tel} className={`font-semibold ${dark ? "text-white" : "text-navy"}`}>{s.phone}</a> : s.phone}{s.landline ? ` · ${s.landline}` : ""}</dd></div>
        <div className="flex items-center gap-2"><dt className="sr-only">Timings</dt><Clock className="h-4 w-4 shrink-0 text-saffron" aria-hidden /><dd className="truncate">{s.openingHours ?? "Please call for consultation timings"}</dd></div>
      </dl>
    </div>
  );
}

export const initials = (name: string) => name.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("");
