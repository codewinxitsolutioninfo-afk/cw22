import { Suspense } from "react";
import { ArticlesSection } from "@/components/home/ArticlesSection";
import { BodyMap } from "@/components/home/BodyMap";
import { ConditionsMarquee, SectionHead } from "@/components/home/Bits";
import { CareJourney } from "@/components/home/CareJourney";
import { DoctorsSlider } from "@/components/home/DoctorsSlider";
import { FacilitiesPanels } from "@/components/home/FacilitiesPanels";
import { WhyHorizontal } from "@/components/home/WhyHorizontal";
import { FactsStrip, type Fact } from "@/components/home/FactsStrip";
import { FaqTabs } from "@/components/home/FaqTabs";
import { HeroCinematic } from "@/components/home/HeroCinematic";
import { NeuroBrainScan } from "@/components/home/NeuroBrainScan";
import { ReachOrbit } from "@/components/home/ReachOrbit";
import { VisitPass } from "@/components/home/VisitPass";
import { AppointmentForm } from "@/components/site/AppointmentForm";
import { JsonLd } from "@/components/site/JsonLd";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { getGallery, getArticles, getDepartments, getDoctors, getFacilities, getFaqs, getServices, getSettings } from "@/lib/data";
import { faqSchema, medicalWebPageSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";
import { telHref } from "@/lib/site";

export async function generateMetadata() {
  return pageMetadata("/");
}

const pick = (s: { slug: string; name: string; summary: string; icon: string; whenToSee: string[] }) => ({ slug: s.slug, name: s.name, summary: s.summary, icon: s.icon, whenToSee: s.whenToSee });

export default async function HomePage() {
  const [s, departments, doctors, services, facilities, faqs, articles, gallery] = await Promise.all([
    getSettings(), getDepartments(), getDoctors(), getServices(), getFacilities(), getFaqs(), getArticles(), getGallery(),
  ]);
  const ortho = services.filter((x) => x.departmentSlug === "orthopedic-care" && x.verified);
  const neuro = services.filter((x) => x.departmentSlug === "paediatric-neurology" && x.verified);
  const fellowships = doctors.flatMap((d) => d.qualifications).filter((q) => /fellowship/i.test(q)).length;

  // Every figure is counted from src/data, so it stays true when the data changes.
  const facts: Fact[] = [
    { value: departments.length, label: "Care departments", note: "Orthopedics, paediatric neurology and rehabilitation", color: "#7ee08f" },
    { value: doctors.length, label: "Specialist doctors", note: "Each leads a department", color: "#2fc2b8" },
    { value: fellowships, label: "Specialist fellowships", note: "Sports medicine & joint replacement; paediatric neurology & epilepsy", color: "#b89cff" },
    { value: services.filter((x) => x.verified).length, label: "Conditions & services listed", note: "As listed by the hospital", color: "#ffb347" },
    { value: s.serviceAreas.length, label: "Towns in our area", note: `${s.serviceAreas.slice(0, 3).join(", ")} and more`, color: "#ffffff" },
  ];

  return (
    <>
      <HeroCinematic phone={s.phone} tel={telHref(s.phone)} address={`${s.address.line1}, ${s.address.line2}, ${s.address.city} ${s.address.postalCode ?? ""}`.trim()} hours={s.openingHours ?? "Please call for consultation timings"} />
      <FactsStrip facts={facts} />
      <ConditionsMarquee rows={[ortho.map((x) => x.name), neuro.map((x) => x.name.replace(" (Electroencephalography)", ""))]} />

      {/* Orthopedics: body map */}
      <section id="specialties" aria-labelledby="ortho-heading" className="relative scroll-mt-24 overflow-hidden bg-white vh-screen">
        <div aria-hidden className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <SectionHead id="ortho-heading" eyebrow="Orthopedic & Joint Care" title={<>Find care by <span className="text-green">where it hurts.</span></>} />
            <p className="vh-reveal text-lg leading-relaxed text-muted lg:pb-2">Led by orthopaedic surgeon Dr. Nanasaheb Bhosale. Tap a point on the body to read about the matching service, from fractures and arthritis to arthroscopic knee surgery and joint replacement.</p>
          </div>
          <div className="mt-10"><BodyMap services={ortho.map(pick)} /></div>
        </div>
      </section>

      {/* Paediatric neurology: 3D brain scan */}
      <section aria-labelledby="neuro-heading" className="grain relative overflow-hidden bg-night py-24 text-white vh-screen">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_55%_at_50%_45%,rgba(30,80,200,0.35),transparent_70%),radial-gradient(ellipse_35%_35%_at_85%_90%,rgba(255,59,92,0.18),transparent)]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="vh-reveal mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#ff6b7f] uppercase"><span aria-hidden className="h-px w-8 bg-[#ff6b7f]" />Paediatric Neurology &amp; Epilepsy<span aria-hidden className="h-px w-8 bg-[#ff6b7f]" /></p>
            <h2 id="neuro-heading" className="mt-4 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-6xl">Care for the <span className="bg-gradient-to-r from-[#6fb2ff] via-[#a78bff] to-[#ff5c7a] bg-clip-text text-transparent">developing brain.</span></h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/65">Led by paediatric neurologist Dr. Pranita N. Bhosale. Pick a condition to read what it is and when to see a doctor.</p>
          </div>
          <div className="mt-14"><NeuroBrainScan services={neuro.map(pick)} /></div>
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" aria-labelledby="doctors-heading" className="scroll-mt-24 bg-white vh-screen">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead id="doctors-heading" eyebrow="Our doctors" title="Meet the specialists" intro="One specialist for each department. Qualifications are shown exactly as listed by the hospital." />
          <div className="mt-10"><DoctorsSlider doctors={doctors} /></div>
        </div>
      </section>

      {/* Why: slides sideways as you scroll */}
      <WhyHorizontal title={<>Two specialties.<br /><span className="text-gradient-warm">One front desk.</span></>} intro={s.aboutShort} items={s.whyChoose} />

      {/* Facilities */}
      <section id="facilities" aria-labelledby="facilities-heading" className="scroll-mt-24 bg-mist vh-screen">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead id="facilities-heading" eyebrow="Facilities" accent="#13a6a0" title="What you'll find inside" intro="Consultation rooms for both departments, EEG and a child neuro rehabilitation area." />
          <div className="mt-12"><FacilitiesPanels facilities={facilities} /></div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery-heading" className="vh-screen overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead id="gallery-heading" eyebrow="Inside the centre" accent="#f08a1c" title="A look inside" intro="Photographs of the centre in Sawe Wadi, Latur." />
          <div className="mt-10"><GalleryTeaser items={gallery} /></div>
        </div>
      </section>

      {/* Journey */}
      <section aria-labelledby="journey-heading" className="bg-white vh-screen">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead id="journey-heading" center eyebrow="Your visit" title="How a visit works, step by step" />
          <div className="mt-10"><CareJourney /></div>
        </div>
      </section>

      {/* Reach + visit pass */}
      <section id="contact" aria-labelledby="visit-heading" className="scroll-mt-24 overflow-hidden bg-mist vh-screen">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionHead id="visit-heading" eyebrow="Location" title={<>In Latur, <span className="text-teal">close to home.</span></>} intro={`The hospital is near Ashok Hotel, Sawe Wadi, Latur, and serves families from ${s.serviceAreas.slice(1).join(", ")}.`} />
            <ReachOrbit city={s.address.city} towns={s.serviceAreas} />
          </div>
        </div>
      </section>

      <section aria-label="Visit details" className="bg-mist pb-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"><VisitPass s={s} /></div>
      </section>

      <ArticlesSection articles={articles} />

      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-white vh-screen">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.6fr] lg:px-8">
          <SectionHead id="faq-heading" eyebrow="FAQs" title="Questions, answered" intro="Quick answers for patients and parents. Can't find yours? Call the hospital." />
          <div className="vh-reveal"><FaqTabs faqs={faqs} /></div>
        </div>
      </section>

      {/* Appointment */}
      <section id="appointment" aria-labelledby="appointment-heading" className="grain vh-screen relative scroll-mt-24 overflow-hidden bg-night text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_10%_10%,rgba(41,148,71,0.35),transparent),radial-gradient(ellipse_50%_60%_at_90%_90%,rgba(118,83,168,0.4),transparent)]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <SectionHead id="appointment-heading" dark eyebrow="Appointments" title={<>Request an <span className="text-gradient-brand">appointment</span></>}
              intro="Send an enquiry in under a minute. It is not a confirmed booking until the hospital team contacts you." />
            <p className="vh-reveal mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">{s.emergencyNote}</p>
          </div>
          <div className="vh-reveal rounded-[2rem] bg-white p-6 text-ink shadow-2xl sm:p-10">
            <Suspense fallback={<div className="h-96" />}><AppointmentForm /></Suspense>
          </div>
        </div>
      </section>

      <JsonLd data={[medicalWebPageSchema("/", "Vighnaharta Ortho & Neurocare, Latur", s.aboutShort), faqSchema(faqs)]} />
    </>
  );
}
