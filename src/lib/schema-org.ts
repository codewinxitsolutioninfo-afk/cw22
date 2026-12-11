import type { Hospital } from "@/data/hospital";
import { photos } from "@/data/photos";
import type { Department, Faq } from "@/data/types";
import type { DoctorWithDept, ServiceWithDept } from "./data";
import { absoluteUrl, real, SITE_URL } from "./site";

/** One hospital entity; departments and doctors all point back to it. */
export const HOSPITAL_ID = `${SITE_URL}/#hospital`;
export const deptId = (slug: string) => `${SITE_URL}/${slug}#department`;
export const doctorId = (slug: string) => `${SITE_URL}/doctors/${slug}#physician`;

const SPECIALTY: Record<string, string[]> = {
  "orthopedic-care": ["Musculoskeletal"],
  "paediatric-neurology": ["Pediatric", "Neurologic"],
  rehabilitation: ["Physiotherapy"],
};

const phones = (s: Hospital) => [s.phone, s.altPhone, s.landline].map((p) => real(p)).filter((p): p is string => Boolean(p));

function postalAddress(s: Hospital) {
  return {
    "@type": "PostalAddress",
    streetAddress: [real(s.address.line1), real(s.address.line2)].filter(Boolean).join(", ") || undefined,
    addressLocality: s.address.city,
    addressRegion: s.address.state,
    postalCode: real(s.address.postalCode),
    addressCountry: s.address.country,
  };
}

/** Medical specialties and verified services offered (for answer engines). */
export function availableServices(services: ServiceWithDept[]) {
  return services.filter((x) => x.verified).map((x) => ({ "@type": "MedicalProcedure", name: x.name, url: absoluteUrl(`/services/${x.slug}`) }));
}

export function hospitalSchema(s: Hospital, departments: Department[], doctors: DoctorWithDept[], services: ServiceWithDept[] = []) {
  const sameAs = Object.values(s.social).map((x) => real(x)).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalOrganization", "MedicalClinic"],
    "@id": HOSPITAL_ID,
    name: s.name,
    alternateName: ["Vighnaharta Ortho & Neurocare, Latur", s.officialName, ...s.alternateNames],
    legalName: real(s.legalName),
    url: SITE_URL,
    description: s.aboutShort,
    logo: absoluteUrl(s.logo.src),
    image: [absoluteUrl("/images/gallery/clinic-entrance.webp"), absoluteUrl("/images/gallery/consultation-room-1.webp"), absoluteUrl(photos.heroMain.src || s.logo.src)],
    openingHours: real(s.openingHoursSchema),
    priceRange: undefined,
    telephone: real(s.phone),
    contactPoint: phones(s).map((telephone) => ({ "@type": "ContactPoint", telephone, contactType: "appointments", areaServed: "IN", availableLanguage: ["en", "mr", "hi"] })),
    email: real(s.email),
    address: postalAddress(s),
    geo: s.geo ? { "@type": "GeoCoordinates", latitude: s.geo.latitude, longitude: s.geo.longitude } : undefined,
    hasMap: real(s.mapLink),
    areaServed: s.serviceAreas.map((name) => ({ "@type": "City", name })),
    medicalSpecialty: ["Musculoskeletal", "Pediatric", "Neurologic", "Physiotherapy"],
    sameAs: sameAs.length ? sameAs : undefined,
    department: departments.map((d) => departmentSchema(d, s, false)),
    employee: doctors.filter((d) => d.verified).map((d) => ({ "@id": doctorId(d.slug) })),
    availableService: services.length ? availableServices(services) : undefined,
  };
}

export function websiteSchema(s: Hospital) {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: s.name, publisher: { "@id": HOSPITAL_ID }, inLanguage: "en-IN" };
}

/** A department of the hospital (not a separate brand): MedicalClinic with parentOrganization = the hospital. */
export function departmentSchema(d: Department, s: Hospital, withContext = true) {
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": "MedicalClinic",
    "@id": deptId(d.slug),
    name: `${d.name} – ${s.name}, Latur`,
    url: absoluteUrl(`/${d.slug}`),
    description: d.intro,
    medicalSpecialty: SPECIALTY[d.slug],
    parentOrganization: { "@id": HOSPITAL_ID },
    telephone: real(s.phone),
    address: postalAddress(s),
  };
}

export function physicianSchema(d: DoctorWithDept, s: Hospital) {
  if (!d.verified) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": doctorId(d.slug),
    name: [d.honorific, d.name].filter(Boolean).join(" "),
    url: absoluteUrl(`/doctors/${d.slug}`),
    image: d.photoUrl ? absoluteUrl(d.photoUrl) : undefined,
    description: real(d.bio),
    medicalSpecialty: SPECIALTY[d.departmentSlug],
    knowsLanguage: real(d.languages),
    knowsAbout: d.specialInterests.length ? d.specialInterests : undefined,
    hasCredential: d.qualifications.length ? d.qualifications.map((name) => ({ "@type": "EducationalOccupationalCredential", name })) : undefined,
    jobTitle: d.role,
    identifier: real(d.registrationNo),
    worksFor: { "@id": HOSPITAL_ID },
    memberOf: { "@id": deptId(d.departmentSlug) },
    address: postalAddress(s),
    telephone: real(s.phone),
  };
}

export function serviceSchema(x: ServiceWithDept) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/services/${x.slug}`)}#service`,
    name: `${x.name} in Latur`,
    description: real(x.summary),
    serviceType: x.name,
    url: absoluteUrl(`/services/${x.slug}`),
    provider: { "@id": deptId(x.departmentSlug) },
    areaServed: { "@type": "City", name: "Latur" },
  };
}

export function servicesSchema(services: ServiceWithDept[]) {
  return services.filter((x) => x.verified).map(serviceSchema);
}

export function medicalWebPageSchema(path: string, name: string, description: string, about?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": about ?? HOSPITAL_ID },
    publisher: { "@id": HOSPITAL_ID },
  };
}

export function faqSchema(faqs: Faq[]) {
  const usable = faqs.filter((f) => real(f.answer));
  if (!usable.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: usable.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.href) })),
  };
}
