import { ContactHero } from "@/components/heroes/PlaceHeroes";
import { Heading, Section } from "@/components/site/Section";
import { ContactBlock } from "@/components/site/ContactBlock";
import { Suspense } from "react";
import { AppointmentForm } from "@/components/site/AppointmentForm";
import { JsonLd } from "@/components/site/JsonLd";
import { getSettings } from "@/lib/data";
import { medicalWebPageSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata("/contact");
}

export default async function ContactPage() {
  const s = await getSettings();
  return (
    <>
      <ContactHero crumbs={[{ name: "Contact Us", href: "/contact" }]} towns={s.serviceAreas} />
      <Section><ContactBlock s={s} /></Section>
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Heading title="Send an appointment enquiry" intro="Fill in the form to send an appointment enquiry, or call the hospital directly using the numbers above." />
            <p className="text-sm text-muted">We serve patients from {s.serviceAreas.join(", ")} and surrounding areas.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 lg:col-span-3"><Suspense fallback={<div className="h-96" />}><AppointmentForm /></Suspense></div>
        </div>
      </Section>
      <JsonLd data={medicalWebPageSchema("/contact", "Contact Vighnaharta Ortho & Neurocare, Latur", "Address, phone numbers and map for Vighnaharta Ortho & Neurocare, Sawe Wadi, Latur")} />
    </>
  );
}
