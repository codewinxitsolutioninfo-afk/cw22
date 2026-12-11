import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Department } from "@/data/types";
import { AppointmentForm } from "./AppointmentForm";
import { PhoneLinks } from "./PhoneLinks";
import { CtaBand, DoctorCard, FaqList, ServiceGrid } from "./Cards";
import { JsonLd } from "./JsonLd";
import { NeuroHero, OrthoHero, RehabHero } from "@/components/heroes/DepartmentHeroes";
import { Heading, Section } from "./Section";
import { getDepartments, getDoctors, getFaqs, getServices, getSettings, serviceAreas } from "@/lib/data";
import { departmentSchema, deptId, faqSchema, medicalWebPageSchema, physicianSchema, servicesSchema } from "@/lib/schema-org";
import { getSeo } from "@/lib/data";

type Block = { title: string; intro?: string; points: string[] };

export async function DepartmentPage({
  slug, accent, appointmentDept, blocks, related,
}: {
  slug: string;
  accent: "green" | "purple" | "teal";
  appointmentDept: string;
  blocks: Block[];
  related: { href: string; label: string }[];
}) {
  const [s, departments, doctors, services, faqs, seo] = await Promise.all([getSettings(), getDepartments(), getDoctors(), getServices(), getFaqs(), getSeo(`/${slug}`)]);
  const dept = departments.find((d) => d.slug === slug) as Department;
  const deptDoctors = doctors.filter((d) => d.departmentId === dept.id);
  const leadDoctors = slug === "rehabilitation" ? doctors.filter((d) => d.departmentSlug === "paediatric-neurology") : deptDoctors;
  const deptServices = services.filter((x) => x.departmentId === dept.id);
  const deptFaqs = faqs.filter((f) => f.category === slug);
  const areas = serviceAreas(s);


  return (
    <>
      {(() => {
        const lead = leadDoctors[0];
        const props = {
          title: `${dept.name} in Latur`, intro: dept.intro, crumbs: [{ name: dept.shortName, href: `/${slug}` }],
          items: deptServices.filter((x) => x.verified).map((x) => x.name.replace(" (Electroencephalography)", "")),
          doctor: lead ? `${lead.honorific ?? ""} ${lead.name}`.trim() : undefined,
          appt: `/book-appointment?department=${encodeURIComponent(dept.name.includes("Neurology") ? "Paediatric Neurology" : dept.name.includes("Rehab") ? "Rehabilitation" : "Orthopedic & Joint Care")}`,
        };
        return slug === "orthopedic-care" ? <OrthoHero {...props} /> : slug === "paediatric-neurology" ? <NeuroHero {...props} /> : <RehabHero {...props} />;
      })()}

      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Heading accent={accent} eyebrow={`Department of ${s.name}`} title={`About ${dept.name}`} />
            <p className="text-lg leading-relaxed text-muted">{dept.description}</p>
          </div>
          <aside className="rounded-2xl bg-mist p-6">
            <h2 className="font-extrabold text-navy">Quick facts</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div><dt className="font-semibold text-navy">Centre</dt><dd className="text-muted">{s.name}, {s.address.city}</dd></div>
              <div><dt className="font-semibold text-navy">Department</dt><dd className="text-muted">{dept.name}</dd></div>
              {leadDoctors.map((d) => (
                <div key={d.id}><dt className="font-semibold text-navy">{slug === "rehabilitation" ? "Guided by" : "Led by"}</dt><dd><Link href={`/doctors/${d.slug}`} className="font-semibold text-teal hover:text-navy">{d.honorific} {d.name}</Link><span className="block text-muted">{d.qualifications.slice(0, 3).join(", ")}</span></dd></div>
              ))}
              <div><dt className="font-semibold text-navy">Address</dt><dd className="text-muted">{s.address.line1}, {s.address.line2}, {s.address.city}</dd></div>
              <div><dt className="font-semibold text-navy">Call</dt><dd><PhoneLinks s={s} linkClassName="font-semibold text-navy hover:text-green" /></dd></div>
              <div><dt className="font-semibold text-navy">Serving</dt><dd className="text-muted">{areas.slice(0, 6).join(", ")} and nearby areas</dd></div>
            </dl>
            <Link href={`/book-appointment?department=${encodeURIComponent(appointmentDept)}`} className="mt-5 block rounded-full bg-navy px-5 py-3 text-center font-bold text-white hover:bg-green">Book appointment</Link>
          </aside>
        </div>
      </Section>

      <Section tone="mist" id="services">
        <Heading accent={accent} eyebrow={slug === "paediatric-neurology" ? "Conditions & services" : "Services"} title={slug === "paediatric-neurology" ? "Conditions we treat and services we offer" : `${dept.shortName} services in Latur`} intro={deptServices.some((x) => !x.verified) ? "Services marked “Availability to be confirmed” are being checked with the hospital." : "As listed by Vighnaharta Ortho & Neurocare. Select a service to learn more."} />
        <ServiceGrid services={deptServices} />
      </Section>

      {blocks.map((b, i) => (
        <Section key={b.title} tone={i % 2 ? "mist" : "white"}>
          <Heading accent={accent} title={b.title} intro={b.intro} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {b.points.map((p) => (
              <li key={p} className="flex gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
                <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${accent === "green" ? "text-green" : accent === "purple" ? "text-purple" : "text-teal"}`} aria-hidden />
                <span className="text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      {leadDoctors.length > 0 && (
        <Section tone={blocks.length % 2 ? "mist" : "white"}>
          <Heading accent={accent} eyebrow="Your specialist" title={slug === "rehabilitation" ? "Doctors guiding rehabilitation" : `Meet our ${dept.shortName.toLowerCase()} specialist`} />
          <div className="grid max-w-4xl gap-6 md:grid-cols-2">{leadDoctors.map((d) => <DoctorCard key={d.id} d={d} />)}</div>
        </Section>
      )}

      {deptFaqs.length > 0 && (
        <Section tone="mist">
          <div className="grid gap-10 lg:grid-cols-3">
            <Heading accent={accent} eyebrow="FAQs" title={`${dept.shortName}: common questions`} />
            <div className="lg:col-span-2"><FaqList faqs={deptFaqs} /></div>
          </div>
        </Section>
      )}

      <Section id="appointment">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Heading accent={accent} eyebrow="Appointment" title={`Request a ${dept.shortName.toLowerCase()} appointment`} intro="Our team will call you to confirm the date and time." />
            <nav aria-label="Related pages" className="mt-6">
              <p className="text-sm font-bold text-navy">Related</p>
              <ul className="mt-2 space-y-1">
                {related.map((r) => <li key={r.href}><Link className="font-semibold text-teal hover:text-navy" href={r.href}>{r.label} →</Link></li>)}
              </ul>
            </nav>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 lg:col-span-3">
            <Suspense fallback={<div className="h-96" />}><AppointmentForm defaultDepartment={appointmentDept} /></Suspense>
          </div>
        </div>
      </Section>

      <CtaBand title={`${dept.name} at Vighnaharta Ortho & Neurocare, Latur`} text="Speak to our team about your concern and the right next step." />
      <JsonLd
        data={[
          medicalWebPageSchema(`/${slug}`, seo.title, seo.description, deptId(slug)),
          departmentSchema(dept, s),
          ...leadDoctors.map((d) => physicianSchema(d, s)).filter(Boolean),
          ...servicesSchema(deptServices),
          faqSchema(deptFaqs),
        ].filter(Boolean)}
      />
    </>
  );
}
