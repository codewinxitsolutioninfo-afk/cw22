import { DoctorsHero } from "@/components/heroes/PeopleHeroes";
import { Section } from "@/components/site/Section";
import { CtaBand, DoctorCard } from "@/components/site/Cards";
import { JsonLd } from "@/components/site/JsonLd";
import { getDoctors, getSettings } from "@/lib/data";
import { medicalWebPageSchema, physicianSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata("/doctors");
}

export default async function DoctorsPage() {
  const [doctors, s] = await Promise.all([getDoctors(), getSettings()]);
  return (
    <>
      <DoctorsHero crumbs={[{ name: "Doctors", href: "/doctors" }]} doctors={doctors} />
      <Section>
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">{doctors.map((d) => <DoctorCard key={d.id} d={d} />)}</div>
      </Section>
      <CtaBand title="Request an appointment with our specialists" text="Choose the department and our team will call you to confirm." />
      <JsonLd data={[medicalWebPageSchema("/doctors", "Our Doctors – Vighnaharta Ortho & Neurocare, Latur", "Doctors at Vighnaharta Ortho & Neurocare, Latur"), ...doctors.map((d) => physicianSchema(d, s)).filter(Boolean)]} />
    </>
  );
}
