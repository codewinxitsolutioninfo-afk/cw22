import Link from "next/link";
import Image from "next/image";
import { ArrowRight, UserRound, ChevronDown } from "lucide-react";
import type { Department, Faq, Facility } from "@/data/types";
import { hospital } from "@/data/hospital";
import type { DoctorWithDept, ServiceWithDept } from "@/lib/data";
import { isPlaceholder, real } from "@/lib/site";
import { Icon } from "./Icon";
import { DeptVisual } from "./Illustrations";
import { Unconfirmed, Val } from "./Placeholder";

const tone = (slug?: string | null) =>
  slug === "orthopedic-care"
    ? { text: "text-green", bg: "bg-green-50", ring: "ring-green/20", btn: "bg-green hover:bg-navy", bar: "from-green to-navy" }
    : slug === "paediatric-neurology"
      ? { text: "text-purple", bg: "bg-purple-50", ring: "ring-purple/20", btn: "bg-purple hover:bg-navy", bar: "from-teal to-purple" }
      : { text: "text-teal", bg: "bg-teal-50", ring: "ring-teal/20", btn: "bg-teal hover:bg-navy", bar: "from-green via-teal to-purple" };
export { tone as deptTone };

const PHOTO: Record<string, string | null> = {
  "orthopedic-care": hospital.images.orthopedic,
  "paediatric-neurology": hospital.images.paediatricNeurology,
  rehabilitation: hospital.images.rehabilitation,
};

/** Department card: department imagery (never a separate logo), accent colour, description and CTA. */
export function DepartmentCard({ dept, text, cta = "Explore Department" }: { dept: Department; text?: string; cta?: string }) {
  const t = tone(dept.slug);
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ${t.ring} transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgba(11,36,66,0.5)]`}>
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        <DeptVisual kind={dept.slug} photo={PHOTO[dept.slug]} className="h-full w-full transition duration-500 group-hover:scale-[1.03]" sizes="(min-width:768px) 600px, 100vw" />
        <div className={`absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r ${t.bar}`} />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className={`text-xs font-bold tracking-wider uppercase ${t.text}`}>Department · Vighnaharta Ortho & Neurocare</p>
        <h3 className="mt-2 text-2xl font-extrabold text-navy">{dept.name}</h3>
        <p className={`mt-1 font-semibold ${t.text}`}>{dept.tagline}</p>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{text ?? dept.intro}</p>
        <Link href={`/${dept.slug}`} className={`mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full px-5 py-3 font-bold text-white transition ${t.btn}`}>
          {cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

const APPT_LABEL: Record<string, string> = { "orthopedic-care": "Orthopedic & Joint Care", "paediatric-neurology": "Paediatric Neurology", rehabilitation: "Rehabilitation" };

/** Service cards: title, patient-friendly summary, icon, Learn More (service page) and an appointment CTA. */
export function ServiceGrid({ services, showDept }: { services: ServiceWithDept[]; showDept?: boolean }) {
  return (
    <ul className="vh-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => {
        const t = tone(s.department?.slug);
        return (
          <li key={s.id} id={s.slug} className="group relative flex scroll-mt-28 flex-col overflow-hidden rounded-[1.6rem] bg-white p-7 ring-1 ring-navy/8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(11,36,66,0.5)]">
            <span aria-hidden className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${t.bar} transition-transform duration-500 group-hover:scale-x-100`} />
            <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${t.bg} ${t.text} transition duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
              <Icon name={s.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-navy">{s.name}</h3>
            {showDept && s.department && <p className={`text-xs font-semibold ${t.text}`}>{s.department.shortName}</p>}
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.summary}</p>
            {!s.verified && <p className="mt-3"><Unconfirmed label="Availability to be confirmed" /></p>}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold">
              <Link href={`/services/${s.slug}`} className={`inline-flex items-center gap-1 ${t.text} hover:text-navy`} aria-label={`Learn more about ${s.name}`}>
                Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link href={`/book-appointment?department=${encodeURIComponent(APPT_LABEL[s.departmentSlug])}`} className="text-navy hover:text-green">Book appointment</Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function DoctorCard({ d, compact }: { d: DoctorWithDept; compact?: boolean }) {
  const t = tone(d.department?.slug);
  const fullName = [d.honorific, d.name].filter(Boolean).join(" ");
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-45px_rgba(11,36,66,0.5)] ring-1 ${t.ring}`}>
      <div className={`relative flex aspect-[4/3] items-center justify-center ${t.bg}`}>
        {d.photoUrl ? (
          <Image src={d.photoUrl} alt={`Photograph of ${fullName}`} fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover object-top" />
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <span className={`flex h-24 w-24 items-center justify-center rounded-[1.6rem] bg-white font-display text-4xl font-extrabold shadow-lg ${t.text}`} aria-hidden>
              {d.name.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("")}
            </span>
            <UserRound className="sr-only" aria-hidden />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className={`text-xs font-bold tracking-wider uppercase ${t.text}`}>{d.department?.shortName}</p>
        <h3 className="mt-1 font-display text-2xl font-extrabold text-navy">
          {d.honorific} <Val v={d.name} />
        </h3>
        <p className="font-medium text-muted">{d.role}</p>
        {!d.verified && <p className="mt-2"><Unconfirmed label="Profile awaiting verification" /></p>}
        {!compact && (
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="font-semibold text-navy">Qualifications</dt><dd className="mt-0.5 text-muted">{d.qualifications.join(" · ")}</dd></div>
            {d.specialInterests.length > 0 && <div><dt className="font-semibold text-navy">Specialization</dt><dd className="mt-0.5 text-muted">{d.specialInterests.join(", ")}</dd></div>}
            {real(d.experience) && <div><dt className="font-semibold text-navy">Experience</dt><dd className="mt-0.5 text-muted">{d.experience}</dd></div>}
            <div><dt className="font-semibold text-navy">Medical registration</dt><dd className="mt-0.5"><Val v={d.registrationNo} fallback="[Registration no. to be added]" /></dd></div>
          </dl>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link href={`/doctors/${d.slug}`} className="rounded-full px-4 py-2 text-sm font-bold text-navy ring-1 ring-slate-300 hover:ring-navy">View profile</Link>
          <Link href={`/book-appointment?department=${encodeURIComponent(d.department?.slug === "orthopedic-care" ? "Orthopedic & Joint Care" : "Paediatric Neurology")}`} className={`rounded-full px-4 py-2 text-sm font-bold text-white ${t.btn}`}>Book appointment</Link>
        </div>
      </div>
    </article>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-navy/8 overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-navy/8">
      {faqs.map((f) => (
        <details key={f.id} className="group p-6 transition-colors open:bg-mist/60 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold text-navy">
            <h3 className="text-base">{f.question}</h3>
            <ChevronDown className="mt-0.5 h-5 w-5 shrink-0 text-teal transition group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 leading-relaxed text-muted"><Val v={f.answer} /></p>
        </details>
      ))}
    </div>
  );
}

export function FacilityGrid({ items }: { items: Facility[] }) {
  return (
    <ul className="vh-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((f) => (
        <li key={f.id} className="group overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-navy/8 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(11,36,66,0.5)]">
          <div className="relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-navy to-[#123f4f]">
            {f.imageUrl ? (
              <Image src={f.imageUrl} alt={f.name} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
            ) : (
              <div className="text-center">
                <Icon name={f.icon} className="mx-auto h-12 w-12 text-white/85 transition duration-500 group-hover:scale-110" />
                <span className="mt-2 block text-[11px] font-semibold text-white/40">Photo to be provided</span>
              </div>
            )}
          </div>
          <div className="p-5">
            <h3 className="font-bold text-navy">{f.name}</h3>
            <p className="mt-1 text-sm text-muted">{isPlaceholder(f.description) ? <Val v={f.description} /> : f.description}</p>
            {!f.verified && <p className="mt-2"><Unconfirmed /></p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="grain relative overflow-hidden bg-night py-20 text-white">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_0%_0%,rgba(41,148,71,0.4),transparent),radial-gradient(ellipse_50%_80%_at_100%_100%,rgba(118,83,168,0.45),transparent)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-slate-200">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/book-appointment" className="vh-sheen rounded-full bg-white px-6 py-3.5 font-bold text-navy">Request an appointment</Link>
          <Link href="/contact" className="glass rounded-full px-6 py-3.5 font-bold text-white hover:bg-white/15">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
