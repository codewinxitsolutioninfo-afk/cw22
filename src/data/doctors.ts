import type { Doctor } from "./types";

/**
 * Doctor profiles. Details below are taken ONLY from the hospital's official prescription/brochure.
 * Do not add degrees, years of experience, awards or timings unless the hospital supplies them.
 * Fields left null are simply not shown on the site.
 * Add a photograph under /public/images/doctors/<slug>.webp and set photoUrl.
 */
const list: Omit<Doctor, "id">[] = [
  {
    slug: "dr-nanasaheb-bhosale",
    name: "Nanasaheb Bhosale",
    honorific: "Dr.",
    role: "Orthopaedic Surgeon",
    departmentSlug: "orthopedic-care",
    qualifications: ["MBBS", "MS Orthopaedics", "Fellowship in Sports Medicine & Joint Replacement, Mumbai"],
    registrationNo: null,
    experience: null,
    specialInterests: ["Orthopedic surgery", "Sports medicine", "Joint replacement", "Arthroscopic surgery", "Bone and joint disorders"],
    bio: "Dr. Nanasaheb Bhosale leads the Orthopedic & Joint Care department at Vighnaharta Ortho & Neurocare, Latur. He holds an MBBS and an MS in Orthopaedics, with a Fellowship in Sports Medicine & Joint Replacement from Mumbai. His work covers orthopedic surgery, sports medicine, joint replacement, arthroscopic surgery and bone and joint disorders.",
    photoUrl: null,
    languages: null,
    consultationHours: null,
    verified: true,
    published: true,
  },
  {
    slug: "dr-pranita-bhosale",
    name: "Pranita N. Bhosale",
    honorific: "Dr.",
    role: "Paediatric Neurologist",
    departmentSlug: "paediatric-neurology",
    qualifications: ["MBBS", "MD Paediatrics", "Fellowship in Paediatric Neurology & Epilepsy", "Wadia Hospital, Mumbai", "Hinduja Hospital, Mumbai"],
    registrationNo: null,
    experience: null,
    specialInterests: ["Paediatric neurology", "Epilepsy and seizures", "Childhood neurological disorders", "Child development concerns", "Child neuro rehabilitation"],
    bio: "Dr. Pranita N. Bhosale leads the Paediatric Neurology & Epilepsy department at Vighnaharta Ortho & Neurocare, Latur. She holds an MBBS and an MD in Paediatrics, with a Fellowship in Paediatric Neurology & Epilepsy, and lists Wadia Hospital, Mumbai and Hinduja Hospital, Mumbai among her credentials. Her work covers paediatric neurology, epilepsy and seizures, childhood neurological disorders, child development concerns and child neuro rehabilitation.",
    photoUrl: null,
    languages: null,
    consultationHours: null,
    verified: true,
    published: true,
  },
];

export const doctors: Doctor[] = list.map((d, i) => ({ ...d, id: i + 1 }));
