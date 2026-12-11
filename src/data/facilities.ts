import type { Facility } from "./types";

/**
 * Facilities. Confirm each one with the hospital, add a real photo path (imageUrl) and set verified: true.
 * Items with hideUntilVerified are NOT shown anywhere on the site until verified is true.
 */
const list: Omit<Facility, "id" | "imageUrl">[] = [
  { name: "Orthopedic OPD", icon: "Stethoscope", description: "Consultations with orthopaedic surgeon Dr. Nanasaheb Bhosale.", verified: true },
  { name: "Paediatric Neurology OPD", icon: "Brain", description: "Consultations with paediatric neurologist Dr. Pranita N. Bhosale.", verified: true },
  { name: "EEG", icon: "Waves", description: "Electroencephalography to help evaluate seizures and epilepsy in children.", verified: true },
  { name: "Child neuro rehabilitation", icon: "Accessibility", description: "Therapy-based support for children with neurological and developmental conditions.", verified: true },
  { name: "Diagnostic support", icon: "ScanSearch", description: "[List verified on-site diagnostics, e.g. X-ray, laboratory.]", verified: false },
  { name: "Inpatient care", icon: "BedDouble", description: "[Confirm whether inpatient beds are available and how many.]", verified: false },
  { name: "Operation theatre", icon: "Scissors", description: "[Confirm availability and describe.]", verified: false },
  { name: "Family waiting area", icon: "Armchair", description: "[Describe waiting and play area for children and families.]", verified: false },
  // Mentioned in the hospital brochure. Hidden until the hospital confirms CURRENT availability (set verified: true).
  { name: "24-hour emergency", icon: "Siren", description: "Round-the-clock emergency care.", verified: false, hideUntilVerified: true },
  { name: "24-hour pharmacy", icon: "Pill", description: "Pharmacy open round the clock.", verified: false, hideUntilVerified: true },
];

export const facilities: Facility[] = list.map((f, i) => ({ ...f, id: i + 1, imageUrl: null }));
