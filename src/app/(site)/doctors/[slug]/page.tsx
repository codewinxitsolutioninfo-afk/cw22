import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UserRound } from "lucide-react";
import { DoctorHero } from "@/components/heroes/PeopleHeroes";
import { Section } from "@/components/site/Section";
import { CtaBand, deptTone } from "@/components/site/Cards";
import { JsonLd } from "@/components/site/JsonLd";
import { Unconfirmed, Val } from "@/components/site/Placeholder";
import { getDoctor, getDoctors, getServices, getSettings } from "@/lib/data";
import { HOURS_FALLBACK, PhoneLinks } from "@/components/site/PhoneLinks";
import { medicalWebPageSchema, physicianSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";
import { isPlaceholder, real, SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  const docs = await getDoctors();
  return docs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = await getDoctor(slug);
  if (!d) return {};
  const name = isPlaceholder(d.name) ? d.role : `${d.honorific ?? ""} ${d.name}`.trim();
  return pageMetadata(`/doctors/${d.slug}`, {
    title: `${name}, ${d.role} in Latur | Vighnaharta Ortho & Neurocare`,
    description: `${name} (${d.qualifications.slice(0, 3).join(", ")}), ${d.role} at Vighnaharta Ortho & Neurocare, Latur. Specialization: ${d.specialInterests.slice(0, 3).join(", ")}. Call 9284710724 for appointments.`,
    image: d.photoUrl,
  });
}

export default async function DoctorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [d, s] = await Promise.all([getDoctor(slug), getSettings()]);
  if (!d) notFound();
  const t = deptTone(d.department?.slug);
  const fullName = `${d.honorific ?? ""} ${d.name}`.trim();
  const rows = ([
    ["Experience", d.experience], ["Languages", d.languages],
  ] as [string, string | null][]).filter(([, v]) => real(v));
  const deptServices = (await getServices()).filter((x) => x.departmentSlug === d.departmentSlug && x.verified);
  return (
    <>
      <DoctorHero d={d} crumbs={[{ name: "Doctors", href: "/doctors" }, { name: isPlaceholder(d.name) ? d.role : fullName, href: `/doctors/${d.slug}` }]} appt={`/book-appointment?department=${encodeURIComponent(d.departmentSlug === "orthopedic-care" ? "Orthopedic & Joint Care" : "Paediatric Neurology")}`} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-3xl ${t.bg}`}>
            {d.photoUrl ? <Image src={d.photoUrl} alt={`Photograph of ${fullName}`} fill sizes="400px" className="object-cover object-top" /> : (
              <div className="text-center">
                <span className={`mx-auto flex h-36 w-36 items-center justify-center rounded-[2rem] bg-white font-display text-6xl font-extrabold shadow-xl ${t.text}`} aria-hidden>
                  {d.name.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <UserRound className="sr-only" aria-hidden />
              </div>
            )}
          </div>
          <div className="lg:col-span-2">
            <p className="font-display text-3xl font-extrabold tracking-tight text-navy">{fullName}</p>
            <p className={`font-semibold ${t.text}`}>{d.role}</p>
            {!d.verified && <p className="mt-2"><Unconfirmed label="Profile awaiting verification by the hospital" /></p>}
            <div className="mt-6 text-lg leading-relaxed text-muted"><Val v={d.bio} /></div>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-mist p-5">
                <dt className="text-sm font-bold text-navy">Qualifications</dt>
                <dd className="mt-2"><ul className="space-y-1 text-muted">{d.qualifications.map((q) => <li key={q}>{q}</li>)}</ul></dd>
              </div>
              <div className="rounded-2xl bg-mist p-5">
                <dt className="text-sm font-bold text-navy">Specialization</dt>
                <dd className="mt-2"><ul className="space-y-1 text-muted">{d.specialInterests.map((q) => <li key={q}>{q}</li>)}</ul></dd>
              </div>
              {rows.map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-mist p-5"><dt className="text-sm font-bold text-navy">{k}</dt><dd className="mt-1 text-muted">{v}</dd></div>
              ))}
              <div className="rounded-2xl bg-mist p-5">
                <dt className="text-sm font-bold text-navy">Medical registration</dt>
                <dd className="mt-1 text-muted"><Val v={d.registrationNo} fallback="[Registration no. to be added]" /></dd>
              </div>
              <div className="rounded-2xl bg-mist p-5">
                <dt className="text-sm font-bold text-navy">Consultation timings & appointments</dt>
                <dd className="mt-1 text-muted">{real(d.consultationHours) ?? HOURS_FALLBACK}: <PhoneLinks s={s} linkClassName="font-semibold text-navy hover:text-green" /></dd>
              </div>
            </dl>
            {deptServices.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-extrabold text-navy">Conditions & services</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {deptServices.map((x) => <li key={x.slug}><Link href={`/services/${x.slug}`} className="inline-block rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-navy ring-1 ring-slate-200 hover:text-green hover:ring-green">{x.name}</Link></li>)}
                </ul>
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/book-appointment?department=${encodeURIComponent(d.department?.slug === "orthopedic-care" ? "Orthopedic & Joint Care" : "Paediatric Neurology")}`} className={`rounded-full px-6 py-3 font-bold text-white ${t.btn}`}>Book appointment</Link>
              {d.department && <Link href={`/${d.department.slug}`} className="rounded-full px-6 py-3 font-bold text-navy ring-1 ring-slate-300">About {d.department.shortName}</Link>}
            </div>
          </div>
        </div>
      </Section>
      <CtaBand title="Questions before your visit?" text="Call or send us a message and our team will help." />
      <JsonLd data={[medicalWebPageSchema(`/doctors/${d.slug}`, fullName, d.role, `${SITE_URL}/doctors/${d.slug}#physician`), physicianSchema(d, s)]} />
    </>
  );
}
