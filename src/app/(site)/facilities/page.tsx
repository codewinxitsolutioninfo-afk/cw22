import Link from "next/link";
import { FacilitiesHero } from "@/components/heroes/PlaceHeroes";
import { Section } from "@/components/site/Section";
import { CtaBand, FacilityGrid } from "@/components/site/Cards";
import { JsonLd } from "@/components/site/JsonLd";
import { getFacilities } from "@/lib/data";
import { medicalWebPageSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata("/facilities");
}

export default async function FacilitiesPage() {
  const facilities = await getFacilities();
  return (
    <>
      <FacilitiesHero crumbs={[{ name: "Facilities", href: "/facilities" }]} facilities={facilities} />
      <Section><FacilityGrid items={facilities} /></Section>
      <Section tone="mist" id="gallery">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:flex-row sm:items-center sm:p-8">
          <div><h2 className="text-xl font-extrabold text-navy">Hospital gallery</h2><p className="mt-1 text-muted">See photographs of our departments and care spaces.</p></div>
          <Link href="/gallery" className="rounded-full bg-teal px-6 py-3 font-bold text-white hover:bg-navy">View gallery</Link>
        </div>
      </Section>
      <CtaBand title="Visit Vighnaharta Ortho & Neurocare" text="Book an appointment or contact us for directions." />
      <JsonLd data={medicalWebPageSchema("/facilities", "Facilities – Vighnaharta Ortho & Neurocare", "Facilities at Vighnaharta Ortho & Neurocare, Latur")} />
    </>
  );
}
