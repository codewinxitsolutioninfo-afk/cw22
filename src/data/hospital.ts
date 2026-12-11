/**
 * THE single source of truth for the hospital identity (name, address, phone).
 * Used everywhere on the site and in structured data, so NAP stays consistent.
 *
 * Anything in [square brackets] is a PLACEHOLDER: it is highlighted on the site
 * and left out of structured data until replaced with verified information.
 */
export const hospital = {
  name: "Vighnaharta Ortho & Neurocare",
  /** Name on the clinic signboard / Google Business Profile. Used in the footer copyright and structured data. */
  officialName: "Vighnaharta Ortho and Child Neuro Care and Rehabilitation Centre, Latur",
  /** Other names people search for (Google listing, Justdial, Instagram). */
  alternateNames: ["Vighnaharta Ortho & Child Neurocare", "Vighnaharta Neurocare and Rehabilitation Centre", "विघ्नहर्ता ऑर्थो & चाइल्ड न्यूरोकेअर"],
  legalName: null as string | null,
  tagline: "Complete Orthopedic & Child Neuro Care in Latur",
  aboutShort:
    "Vighnaharta Ortho & Neurocare is a specialty centre in Latur, Maharashtra with two specialty departments: Orthopedic & Joint Care, led by orthopaedic surgeon Dr. Nanasaheb Bhosale, and Paediatric Neurology & Epilepsy with Child Neuro Rehabilitation, led by paediatric neurologist Dr. Pranita N. Bhosale.",
  aboutLong:
    "Vighnaharta Ortho & Neurocare, Latur is one centre with two dedicated specialty departments. The Orthopedic & Joint Care department, led by Dr. Nanasaheb Bhosale (MBBS, MS Orthopaedics, Fellowship in Sports Medicine & Joint Replacement, Mumbai), treats accidents and fractures, arthritis, spine disorders and sports injuries, and offers arthroscopic knee surgery and joint replacement.\n\nThe Paediatric Neurology & Epilepsy department, led by Dr. Pranita N. Bhosale (MBBS, MD Paediatrics, Fellowship in Paediatric Neurology & Epilepsy), cares for children with epilepsy and seizures, cerebral palsy, developmental delay, hyperactivity, autism spectrum disorder, genetic disorders, muscular dystrophy and delayed speech, with EEG and child neuro rehabilitation.\n\nBoth departments share one hospital, one front desk and one appointment process, so families can reach the right specialist easily and care can be coordinated when a patient needs more than one kind of support.\n\n[Hospital story, year established, mission and vision to be provided by the hospital.]",
  logo: {
    src: "/logos/vighnaharta-orthopedic-joint-care.jpeg",
    width: 1254,
    height: 1254,
    alt: "Vighnaharta Orthopedic & Joint Care logo",
  },
  /**
   * Optional real photographs (place files in /public/images/ and set the path, e.g. "/images/hero.webp").
   * Until supplied, original medical illustrations are shown instead. Use only photos the hospital owns.
   */
  images: {
    orthopedic: null as string | null,
    paediatricNeurology: null as string | null,
    rehabilitation: null as string | null,
  },
  address: {
    // As on the Google Business Profile ("Samor" = opposite).
    line1: "Near Ashok Hotel, Opposite Rama Cinema",
    line2: "Sawe Wadi" as string | null,
    city: "Latur",
    state: "Maharashtra",
    /** Not in the brochure: add the 6-digit PIN code when the hospital confirms it. */
    postalCode: "413531" as string | null,
    country: "IN",
  },
  /** Official numbers from the hospital brochure. */
  phone: "+91 92847 10724",
  altPhone: "+91 95033 70013" as string | null,
  /** Clinic landline (signboard and Instagram "Book now"). */
  landline: "02382 350443" as string | null,
  /** WhatsApp number in international format, digits only, e.g. "919800000000". Enables the WhatsApp appointment enquiry. */
  // ⚠ Assumed to be the main mobile number: CONFIRM it is on WhatsApp (used by the floating WhatsApp button and the form).
  whatsapp: "919284710724" as string | null,
  /** Optional external booking page supplied by the hospital (e.g. a practice-management booking link). */
  bookingUrl: null as string | null,
  /** Not supplied yet: leave null to hide. */
  email: null as string | null,
  /** OPD timings not supplied yet: leave null and the site asks visitors to call for timings. */
  // From the Google listing ("Opens 10 AM"). Full OPD hours per department still to be confirmed.
  openingHours: "Opens 10 AM · call to confirm OPD timings" as string | null,
  /** schema.org openingHours; leave null until full hours are confirmed. */
  openingHoursSchema: null as string | null,
  emergencyNote:
    "In a medical emergency, call 108 or go to the nearest emergency department immediately. Online enquiries are not monitored around the clock.",
  /** Google Maps → Share → Embed a map → copy the src URL. */
  /** Address-based map. For the exact pin, replace with the embed URL from the hospital's Google Business Profile. */
  mapEmbedUrl: "https://www.google.com/maps?q=Vighnaharta%20Ortho%20and%20Child%20Neuro%20Care%20and%20Rehabilitation%20Centre%2C%20Sawe%20Wadi%2C%20Latur%20413531&output=embed" as string | null,
  mapLink: "https://www.google.com/maps/search/?api=1&query=Vighnaharta%20Ortho%20and%20Child%20Neuro%20Care%20and%20Rehabilitation%20Centre%2C%20Latur" as string | null,
  geo: null as { latitude: number; longitude: number } | null,
  serviceAreas: ["Latur", "Ausa", "Nilanga", "Udgir", "Ahmedpur", "Chakur", "Renapur", "Osmanabad (Dharashiv)", "Beed", "Nanded"],
  social: {
    googleBusiness: null as string | null,
    facebook: null as string | null,
    instagram: "https://www.instagram.com/vighnahartaneurocare/" as string | null,
    youtube: null as string | null,
  },
  /** Only list strengths the hospital can verify. */
  whyChoose: [
    { title: "Two specialties, one hospital", text: "Orthopedic & joint care and paediatric neurology under one roof in Latur, with one front desk for families." },
    { title: "Fellowship-trained specialists", text: "An orthopaedic surgeon with a fellowship in sports medicine & joint replacement, and a paediatric neurologist with a fellowship in paediatric neurology & epilepsy." },
    { title: "Epilepsy care and EEG for children", text: "Evaluation and long-term care for children with seizures and epilepsy, with EEG available in the department." },
    { title: "Child neuro rehabilitation", text: "Therapy-based support for children with neurological and developmental conditions, planned with the paediatric neurologist." },
  ],
};

export type Hospital = typeof hospital;

export const APPOINTMENT_DEPARTMENTS = ["Orthopedic & Joint Care", "Paediatric Neurology", "Rehabilitation"] as const;

/** Facilities mentioned in the brochure but NOT shown until the hospital confirms current availability: see src/data/facilities.ts. */
export const TIME_SLOTS = ["Morning (10 AM – 1 PM)", "Afternoon (1 PM – 4 PM)", "Evening (4 PM – 8 PM)", "Any time"] as const;
