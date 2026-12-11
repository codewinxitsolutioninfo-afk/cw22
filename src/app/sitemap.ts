import type { MetadataRoute } from "next";
import { getArticles, getDoctors, getServices } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, doctors, services] = await Promise.all([getArticles(), getDoctors(), getServices()]);
  const core: [string, number][] = [
    ["/", 1], ["/orthopedic-care", 0.95], ["/paediatric-neurology", 0.95], ["/rehabilitation", 0.85], ["/doctors", 0.8],
    ["/book-appointment", 0.8], ["/contact", 0.8], ["/about", 0.7], ["/facilities", 0.6], ["/gallery", 0.5], ["/health-articles", 0.6],
  ];
  return [
    ...core.map(([p, priority]) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority })),
    ...doctors.map((d) => ({ url: absoluteUrl(`/doctors/${d.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...services.map((x) => ({ url: absoluteUrl(`/services/${x.slug}`), changeFrequency: "monthly" as const, priority: x.verified ? 0.75 : 0.4 })),
    ...articles.map((a) => ({ url: absoluteUrl(`/health-articles/${a.slug}`), lastModified: a.updatedAt, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
