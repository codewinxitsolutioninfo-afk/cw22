import { Suspense } from "react";
import { PhoneCall, ClipboardList, CalendarCheck } from "lucide-react";
import { AppointmentHero } from "@/components/heroes/InfoHeroes";
import { Section } from "@/components/site/Section";
import { AppointmentForm } from "@/components/site/AppointmentForm";
import { JsonLd } from "@/components/site/JsonLd";
import { medicalWebPageSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata("/book-appointment");
}

const steps = [
  { icon: ClipboardList, t: "Fill in the enquiry", d: "Enter the patient's details and choose a department." },
  { icon: PhoneCall, t: "Send it on WhatsApp", d: "Your enquiry opens in WhatsApp, ready to send to the hospital." },
  { icon: CalendarCheck, t: "We confirm with you", d: "Your appointment is confirmed only when our team contacts you." },
];

export default function BookAppointmentPage() {
  return (
    <>
      <AppointmentHero crumbs={[{ name: "Book Appointment", href: "/book-appointment" }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <ol className="space-y-4 lg:col-span-2">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-4 rounded-2xl bg-mist p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
                <div><p className="flex items-center gap-2 font-bold text-navy"><s.icon className="h-4 w-4 text-teal" aria-hidden />{s.t}</p><p className="text-sm text-muted">{s.d}</p></div>
              </li>
            ))}
            <li className="rounded-2xl bg-red-50 p-5 text-sm text-red-800">Emergency? Call 108 or go to the nearest emergency department. Do not use this form.</li>
          </ol>
          <div id="appointment-form" className="scroll-mt-32 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 lg:col-span-3">
            <Suspense fallback={<div className="h-96" />}><AppointmentForm /></Suspense>
          </div>
        </div>
      </Section>
      <JsonLd data={medicalWebPageSchema("/book-appointment", "Book an appointment – Vighnaharta Ortho & Neurocare, Latur", "Appointment enquiry form")} />
    </>
  );
}
