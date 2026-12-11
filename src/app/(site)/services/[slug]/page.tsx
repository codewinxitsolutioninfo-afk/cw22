import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import { ServiceHero } from "@/components/heroes/InfoHeroes";
import { Section } from "@/components/site/Section";
import { CtaBand, DoctorCard, deptTone } from "@/components/site/Cards";
import { Icon } from "@/components/site/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { Unconfirmed } from "@/components/site/Placeholder";
import { PhoneLinks } from "@/components/site/PhoneLinks";
import { getDoctors, getService, getServices, getSettings } from "@/lib/data";
import { deptId, medicalWebPageSchema, serviceSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";

const APPT: Record<string, string> = { "orthopedic-care": "Orthopedic & Joint Care", "paediatric-neurology": "Paediatric Neurology", rehabilitation: "Rehabilitation" };
const ACCENT = { "orthopedic-care": "green", "paediatric-neurology": "purple", rehabilitation: "teal" } as const;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = await getService(slug);
  if (!x) return {};
  return pageMetadata(`/services/${x.slug}`, {
    title: `${x.name} in Latur | Vighnaharta Ortho & Neurocare`,
    description: `${x.summary} ${x.department?.name ?? ""} at Vighnaharta Ortho & Neurocare, Sawe Wadi, Latur. Call 9284710724 or 9503370013.`.slice(0, 300),
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [x, all, doctors, s] = await Promise.all([getService(slug), getServices(), getDoctors(), getSettings()]);
  if (!x || !x.department) notFound();
  const dept = x.department;
  const t = deptTone(dept.slug);
  // Rehabilitation is guided by the paediatric neurologist; other departments show their own doctor.
  const doc = doctors.filter((d) => d.departmentSlug === (dept.slug === "rehabilitation" ? "paediatric-neurology" : dept.slug));
  const related = all.filter((r) => r.departmentSlug === dept.slug && r.slug !== x.slug);
  const apptHref = `/book-appointment?department=${encodeURIComponent(APPT[dept.slug])}`;

  return (
    <>
      <ServiceHero x={x} deptName={dept.name} crumbs={[{ name: dept.shortName, href: `/${dept.slug}` }, { name: x.name, href: `/services/${x.slug}` }]} appt={apptHref} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${t.bg} ${t.text}`}><Icon name={x.icon} className="h-7 w-7" /></span>
              <p className={`text-sm font-bold tracking-wider uppercase ${t.text}`}>{dept.name} · Vighnaharta Ortho & Neurocare</p>
            </div>
            {!x.verified && <p className="mt-4"><Unconfirmed label="Availability to be confirmed with the hospital" /></p>}
            <h2 className="mt-8 text-2xl font-extrabold text-navy">About {x.name.toLowerCase().startsWith("eeg") ? "the EEG test" : x.name.toLowerCase()}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{x.about}</p>

            <h2 className="mt-10 text-2xl font-extrabold text-navy">When to see a doctor</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {x.whenToSee.map((p) => (
                <li key={p} className="flex gap-3 rounded-xl bg-mist p-4"><CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${t.text}`} aria-hidden /><span className="text-ink">{p}</span></li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">Every patient is different. Treatment is planned only after a consultation, and outcomes vary from person to person. In an emergency, call 108.</p>
          </div>

          <aside className="h-fit space-y-4 rounded-3xl bg-mist p-6 lg:sticky lg:top-32">
            <h2 className="text-lg font-extrabold text-navy">Book a consultation</h2>
            <p className="text-sm text-muted">Vighnaharta Ortho & Neurocare, {s.address.line1}, {s.address.line2}, Latur.</p>
            <p className="flex gap-2 text-sm"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden /><PhoneLinks s={s} linkClassName="font-semibold text-navy hover:text-green" /></p>
            <Link href={apptHref} className={`flex items-center justify-center gap-2 rounded-full px-5 py-3 font-bold text-white ${t.btn}`}><CalendarCheck className="h-4 w-4" aria-hidden /> Book appointment</Link>
            <Link href={`/${dept.slug}`} className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-navy ring-1 ring-slate-200">About {dept.shortName} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </aside>
        </div>
      </Section>

      {doc.length > 0 && (
        <Section tone="mist">
          <h2 className="mb-8 text-2xl font-extrabold text-navy">{dept.slug === "rehabilitation" ? "Guided by" : "Your specialist"}</h2>
          <div className="grid max-w-4xl gap-6 md:grid-cols-2">{doc.map((d) => <DoctorCard key={d.id} d={d} />)}</div>
        </Section>
      )}

      {related.length > 0 && (
        <Section>
          <h2 className="text-2xl font-extrabold text-navy">More {dept.shortName.toLowerCase()} services in Latur</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.slug}><Link href={`/services/${r.slug}`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy ring-1 ring-slate-200 hover:text-green hover:ring-green">{r.name}</Link></li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand title={`${x.name} at Vighnaharta Ortho & Neurocare, Latur`} text="Call the hospital or send an appointment enquiry. Our team will confirm a time with you." />
      <JsonLd data={[medicalWebPageSchema(`/services/${x.slug}`, `${x.name} in Latur`, x.summary, deptId(dept.slug)), x.verified ? serviceSchema(x) : null].filter(Boolean)} />
    </>
  );
}
