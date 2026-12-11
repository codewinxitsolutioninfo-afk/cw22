export type Department = {
  id: number;
  slug: "orthopedic-care" | "paediatric-neurology" | "rehabilitation";
  name: string;
  shortName: string;
  /** Department name as part of the one hospital (never a separate brand). */
  brandName: string;
  tagline: string;
  intro: string;
  description: string;
  sortOrder: number;
};

export type Doctor = {
  id: number;
  slug: string;
  name: string;
  honorific: string | null;
  role: string;
  departmentSlug: Department["slug"];
  /** Each degree / fellowship exactly as supplied by the hospital. */
  qualifications: string[];
  registrationNo: string | null;
  experience: string | null;
  /** Areas of specialization exactly as supplied by the hospital. */
  specialInterests: string[];
  bio: string | null;
  /** Path under /public (e.g. /images/doctors/name.webp) once a real photograph is supplied. */
  photoUrl: string | null;
  languages: string | null;
  consultationHours: string | null;
  /** Set to true ONLY after the hospital has verified every detail. Verified doctors get Physician schema. */
  verified: boolean;
  published: boolean;
};

export type Service = {
  id: number;
  slug: string;
  name: string;
  summary: string;
  /** Longer patient-friendly explanation for the service page (no promises of cure). */
  about: string;
  /** "When to see a doctor" points for the service page. */
  whenToSee: string[];
  icon: string;
  departmentSlug: Department["slug"];
  /** true only when the hospital has confirmed the service is offered. */
  verified: boolean;
  published: boolean;
};

export type Facility = {
  id: number; name: string; icon: string; description: string; imageUrl: string | null; verified: boolean;
  /** Hidden everywhere on the site until verified is set to true. */
  hideUntilVerified?: boolean;
};
export type Faq = { id: number; question: string; answer: string; category: "general" | "appointments" | Department["slug"] };
export type GalleryItem = { id: number; title: string; imageUrl: string; alt: string; width: number; height: number; area?: string };
export type ArticleTopic = "orthopedic-health" | "joint-health" | "childhood-neurological-conditions" | "epilepsy" | "child-development" | "rehabilitation";
export type Article = {
  id: number;
  topic: ArticleTopic;
  slug: string;
  title: string;
  excerpt: string;
  departmentSlug: Department["slug"] | null;
  content: string;
  coverUrl: string | null;
  author: string;
  reviewedBy: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  publishedAt: string;
  updatedAt: string;
};
