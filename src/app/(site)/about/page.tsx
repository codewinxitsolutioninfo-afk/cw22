import Link from "next/link";
import { AboutHero } from "@/components/heroes/PeopleHeroes";
import { Heading, Section } from "@/components/site/Section";
import { CtaBand, DepartmentCard } from "@/components/site/Cards";
import { JsonLd } from "@/components/site/JsonLd";
import { Val } from "@/components/site/Placeholder";
import { getDepartments, getDoctors, getServices, getSettings } from "@/lib/data";
import { medicalWebPageSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";
import { isPlaceholder } from "@/lib/site";

export async function generateMetadata() {
  return pageMetadata("/about");
}

export default async function AboutPage() {
  const [s, departments, doctors, services] = await Promise.all([getSettings(), getDepartments(), getDoctors(), getServices()]);
  const leadOf = (slug: string) => { const d = doctors.find((x) => x.departmentSlug === slug); return d ? `${d.honorific ?? ""} ${d.name}`.trim() : ""; };
  const stats = [
    { value: String(departments.length), label: "Care departments" },
    { value: String(doctors.length), label: "Specialist doctors" },
    { value: String(services.filter((x) => x.verified).length), label: "Conditions & services listed" },
    { value: String(s.serviceAreas.length), label: "Towns in our area" },
  ];
  const ortho = departments.find((d) => d.slug === "orthopedic-care")!;
  const neuro = departments.find((d) => d.slug === "paediatric-neurology")!;
  return (
    <>
      <AboutHero crumbs={[{ name: "About Us", href: "/about" }]} stats={stats} ortho={{ name: ortho.name, lead: leadOf("orthopedic-care") }} neuro={{ name: neuro.name, lead: leadOf("paediatric-neurology") }} />
      <Section>
        <div className="max-w-3xl">
          <Heading title="One hospital, two specialty departments, an integrated approach" />
          {s.aboutLong.split(/\n{2,}/).map((p, i) => (
            <p key={i} className="mb-4 text-lg leading-relaxed text-muted">{isPlaceholder(p) ? <Val v={p} /> : p}</p>
          ))}
        </div>
      </Section>
      <Section tone="mist">
        <Heading center title="Our two departments" intro="Both are departments of the same Vighnaharta Ortho & Neurocare, sharing one front desk and one appointment process, with child neuro rehabilitation supporting young patients." />
        <div className="grid gap-6 md:grid-cols-2">
          <DepartmentCard dept={ortho} />
          <DepartmentCard dept={neuro} />
        </div>
        <p className="mt-8 text-center text-muted">Children are also supported by our <Link className="font-bold text-teal" href="/rehabilitation">child neuro rehabilitation</Link>, and you can <Link className="font-bold text-teal" href="/doctors">meet our doctors</Link>.</p>
      </Section>
      <Section>
        <Heading title="Why families choose us" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {s.whyChoose.map((w) => (
            <li key={w.title} className="rounded-2xl bg-mist p-5">
              <p className="font-bold text-navy"><Val v={w.title} /></p>
              <p className="mt-1 text-sm text-muted">{isPlaceholder(w.text) ? <Val v={w.text} /> : w.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title="Have a question for our team?" text="Get in touch or request an appointment with either department." />
      <JsonLd data={medicalWebPageSchema("/about", "About Vighnaharta Ortho & Neurocare, Latur", s.aboutShort)} />
    </>
  );
}
