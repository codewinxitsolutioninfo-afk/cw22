import Link from "next/link";
import { Images } from "lucide-react";
import { GalleryHero } from "@/components/heroes/PlaceHeroes";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { Section } from "@/components/site/Section";
import { CtaBand } from "@/components/site/Cards";
import { JsonLd } from "@/components/site/JsonLd";
import { getGallery } from "@/lib/data";
import { medicalWebPageSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export async function generateMetadata() {
  return pageMetadata("/gallery");
}

export default async function GalleryPage() {
  const gallery = await getGallery();
  return (
    <>
      <GalleryHero crumbs={[{ name: "Gallery", href: "/gallery" }]} items={gallery} />
      <Section>
        {gallery.length ? (
          <>
            <GalleryGrid items={gallery} />
            <p className="mt-8 text-sm text-muted">Photographs of the centre, lightly retouched for exposure and colour. No patients are shown.</p>
          </>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl bg-mist p-10 text-center">
            <Images className="mx-auto h-10 w-10 text-teal" aria-hidden />
            <p className="mt-4 text-lg font-bold text-navy">Photographs of the hospital will be added here soon.</p>
            <p className="mt-2 text-sm text-amber-800">[Hospital to supply real photographs: add them to src/data/gallery.ts]</p>
            <Link href="/facilities" className="mt-6 inline-block font-bold text-teal hover:text-navy">See our facilities →</Link>
          </div>
        )}
      </Section>
      <CtaBand title="Visit Vighnaharta Ortho & Neurocare" text="Book an appointment or contact us for directions." />
      <JsonLd data={[medicalWebPageSchema("/gallery", "Gallery – Vighnaharta Ortho & Neurocare, Latur", "Photographs of Vighnaharta Ortho & Neurocare, Latur"), {
        "@context": "https://schema.org", "@type": "ImageGallery", name: "Vighnaharta Ortho & Neurocare, Latur – photo gallery",
        image: gallery.map((g) => ({ "@type": "ImageObject", contentUrl: absoluteUrl(g.imageUrl), name: g.title, description: g.alt, width: g.width, height: g.height })),
      }]} />
    </>
  );
}
