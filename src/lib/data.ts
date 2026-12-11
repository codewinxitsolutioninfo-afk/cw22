/**
 * Static content access. All content lives in src/data/*.ts (no database, no CMS).
 * Functions stay async so pages read the same way if a data source is ever added.
 */
import { articles } from "@/data/articles";
import { departments } from "@/data/departments";
import { doctors } from "@/data/doctors";
import { facilities } from "@/data/facilities";
import { faqs } from "@/data/faqs";
import { gallery } from "@/data/gallery";
import { hospital, type Hospital } from "@/data/hospital";
import { seo, type SeoEntry } from "@/data/seo";
import { services } from "@/data/services";
import type { Article, Department, Doctor, Service } from "@/data/types";

export type { Department, Facility, Faq } from "@/data/types";
export type { SeoEntry };
type WithDept = { department: Department | null; departmentId: number | null };
export type DoctorWithDept = Doctor & WithDept;
export type ServiceWithDept = Service & WithDept;
export type ArticleWithDept = Article & WithDept;

const deptOf = (slug: string | null): WithDept => {
  const department = departments.find((d) => d.slug === slug) ?? null;
  return { department, departmentId: department?.id ?? null };
};

export async function getSettings(): Promise<Hospital> {
  return hospital;
}
export async function getDepartments() {
  return [...departments].sort((a, b) => a.sortOrder - b.sortOrder);
}
export async function getDepartment(slug: string) {
  return departments.find((d) => d.slug === slug) ?? null;
}
export async function getDoctors(): Promise<DoctorWithDept[]> {
  return doctors.filter((d) => d.published).map((d) => ({ ...d, ...deptOf(d.departmentSlug) }));
}
export async function getDoctor(slug: string) {
  return (await getDoctors()).find((d) => d.slug === slug) ?? null;
}
export async function getServices(): Promise<ServiceWithDept[]> {
  return services.filter((s) => s.published).map((s) => ({ ...s, ...deptOf(s.departmentSlug) }));
}
export async function getFacilities() {
  return facilities.filter((f) => f.verified || !f.hideUntilVerified);
}
export async function getService(slug: string) {
  return (await getServices()).find((s) => s.slug === slug) ?? null;
}
export async function getFaqs() {
  return faqs;
}
// Patient testimonials were removed: the NMC Guidelines on Ethical Advertising & Public Communication (2026)
// prohibit using patient testimonials or success stories to promote services, even with consent.
export async function getGallery() {
  return gallery;
}
export async function getArticles(): Promise<ArticleWithDept[]> {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).map((a) => ({ ...a, ...deptOf(a.departmentSlug) }));
}
export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug) ?? null;
}

export async function getSeo(path: string, fallback?: Partial<SeoEntry & { ogImage: string | null }>) {
  const base = seo[path];
  return {
    title: base?.title || fallback?.title || seo["/"].title,
    description: base?.description || fallback?.description || seo["/"].description,
    keywords: base?.keywords || fallback?.keywords,
    ogImage: fallback?.ogImage || null,
  };
}

export const whyChooseItems = (s: Hospital) => s.whyChoose;
export const serviceAreas = (s: Hospital) => s.serviceAreas;
