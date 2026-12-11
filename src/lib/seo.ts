import type { Metadata } from "next";
import { getSeo } from "./data";
import { absoluteUrl } from "./site";

export async function pageMetadata(
  path: string,
  override?: Partial<{ title: string; description: string; image: string | null; type: "website" | "article" }>,
): Promise<Metadata> {
  const seo = await getSeo(path, { title: override?.title, description: override?.description, ogImage: override?.image });
  const { title, description } = seo;
  const image = seo.ogImage || "/opengraph-image";
  const photo = { url: absoluteUrl("/images/gallery/clinic-entrance.webp"), alt: "Vighnaharta Ortho & Child Neuro Care, Sawe Wadi, Latur" };
  const images = [{ url: absoluteUrl(image), alt: "Vighnaharta Ortho & Neurocare, Latur" }, photo];
  return {
    title,
    description,
    keywords: seo.keywords,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: override?.type ?? "website",
      url: absoluteUrl(path),
      siteName: "Vighnaharta Ortho & Child Neuro Care, Latur",
      locale: "en_IN",
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}
