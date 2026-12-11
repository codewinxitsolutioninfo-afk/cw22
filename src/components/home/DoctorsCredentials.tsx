import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, GraduationCap, IdCard } from "lucide-react";
import type { DoctorWithDept } from "@/lib/data";
import { real } from "@/lib/site";
import { stagger } from "./ui";

const TONES = {
  "orthopedic-care": { grad: "from-green to-[#1f8a64]", text: "text-green", soft: "bg-green-50", line: "from-green/70 to-green/0", appt: "Orthopedic & Joint Care" },
  "paediatric-neurology": { grad: "from-purple to-teal", text: "text-purple", soft: "bg-purple-50", line: "from-purple/70 to-purple/0", appt: "Paediatric Neurology" },
  rehabilitation: { grad: "from-teal to-green", text: "text-teal", soft: "bg-teal-50", line: "from-teal/70 to-teal/0", appt: "Rehabilitation" },
};

const initials = (name: string) => name.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("");

/** Kind of credential, for the small label on each rung of the ladder. */
const kind = (q: string) => (/^MBBS/.test(q) ? "Degree" : /^(MS|MD|DNB|DM|MCh)\b/.test(q) ? "Post-graduate" : /Fellowship/i.test(q) ? "Fellowship" : "Training");

/**
 * Doctor directory cards with a "credential ladder": every qualification exactly as supplied by the hospital,
 * plus registration details (NMC: directories list name, recognised qualifications, specialty and registration).
 */
export function DoctorsCredentials({ doctors }: { doctors: DoctorWithDept[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {doctors.map((d, idx) => {
        const t = TONES[d.departmentSlug];
        const full = `${d.honorific ?? ""} ${d.name}`.trim();
        return (
          <article key={d.slug} className={`${idx ? "vh-slide-r" : "vh-slide-l"} group relative flex flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-navy/8 shadow-[0_30px_60px_-40px_rgba(11,36,66,0.5)]`}>
            <div className={`relative h-28 bg-gradient-to-r ${t.grad}`}>
              <div aria-hidden className="dot-grid-light absolute inset-0" />
              <p className="absolute top-5 right-6 text-right text-xs font-bold tracking-[0.18em] text-white/80 uppercase">{d.department?.name}</p>
            </div>
            <div className="relative -mt-14 flex flex-col gap-4 px-7">
              <div className={`relative h-28 w-28 shrink-0 overflow-hidden rounded-[1.6rem] bg-gradient-to-br ${t.grad} p-[3px] shadow-xl`}>
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[1.45rem] bg-white">
                  {d.photoUrl ? (
                    <Image src={d.photoUrl} alt={`Photograph of ${full}`} width={220} height={220} className="h-full w-full object-cover object-top" />
                  ) : (
                    <span className={`font-display text-4xl font-extrabold ${t.text}`} aria-hidden>{initials(d.name)}</span>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-[1.7rem]">{full}</h3>
                <p className={`font-semibold ${t.text}`}>{d.role}</p>
              </div>
            </div>

            <div className="grid flex-1 gap-6 p-7 sm:grid-cols-[1.1fr_0.9fr]">
              {/* Credential ladder */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-navy/60 uppercase"><GraduationCap className="h-4 w-4" aria-hidden /> Qualifications</p>
                <ol className="vh-stagger relative mt-4 space-y-4 pl-6">
                  <span aria-hidden className={`absolute top-1 bottom-1 left-[7px] w-0.5 bg-gradient-to-b ${t.line}`} />
                  {d.qualifications.map((q, i) => (
                    <li key={q} style={stagger(i)} className="relative">
                      <span aria-hidden className={`absolute top-1 -left-6 h-4 w-4 rounded-full border-[3px] border-white bg-gradient-to-br ${t.grad} shadow`} />
                      <span className="block text-[10px] font-bold tracking-[0.16em] text-navy/45 uppercase">{kind(q)}</span>
                      <span className="block font-semibold leading-snug text-navy">{q}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-bold tracking-wider text-navy/60 uppercase">Areas of work</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {d.specialInterests.map((s) => <li key={s} className={`rounded-full ${t.soft} px-3 py-1 text-xs font-semibold text-navy`}>{s}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl bg-mist p-4 text-sm">
                  <p className="flex items-center gap-2 font-bold text-navy"><IdCard className="h-4 w-4" aria-hidden /> Medical registration</p>
                  {real(d.registrationNo) ? (
                    <p className="mt-1 text-muted">{d.registrationNo}</p>
                  ) : (
                    <p className="mt-1 rounded bg-amber-50 px-1.5 py-0.5 text-xs text-amber-800 ring-1 ring-amber-200" title="Placeholder: to be supplied by the hospital">[Registration no. to be added]</p>
                  )}
                </div>
                {d.verified && <p className="flex items-center gap-1.5 text-xs font-semibold text-muted"><BadgeCheck className="h-4 w-4 text-green" aria-hidden /> Details as listed by the hospital</p>}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-navy/6 px-7 py-5">
              <Link href={`/doctors/${d.slug}`} className="group/l inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold text-navy ring-1 ring-navy/12 hover:ring-navy">
                Full profile <ArrowUpRight className="h-4 w-4 transition group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" aria-hidden />
              </Link>
              <Link href={`/book-appointment?department=${encodeURIComponent(t.appt)}`} className={`rounded-full bg-gradient-to-r ${t.grad} px-5 py-2.5 text-sm font-bold text-white`}>Request appointment</Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
