import Image from "next/image";

/**
 * The hospital's two official logos, supplied by the hospital (white background removed, artwork unchanged):
 *  - Orthopedic & Joint Care (tree + knee joint, green / navy / saffron)
 *  - Paediatric Neurology (brain tree + child, purple / magenta)
 * "mark" = emblem only (for the header), "full" = emblem with the name (for the footer and About page).
 */
export const BRANDS = {
  ortho: {
    name: "Orthopedic & Joint Care",
    mark: { src: "/logos/ortho-mark.webp", w: 320, h: 305 },
    full: { src: "/logos/ortho-full.webp", w: 694, h: 720 },
    alt: "Vighnaharta Orthopedic & Joint Care logo",
    color: "#299447",
  },
  neuro: {
    name: "Paediatric Neurology",
    mark: { src: "/logos/neuro-mark.webp", w: 320, h: 254 },
    full: { src: "/logos/neuro-full.webp", w: 686, h: 720 },
    alt: "Vighnaharta Paediatric Neurology logo",
    color: "#6b2fa3",
  },
} as const;

export type BrandKey = keyof typeof BRANDS;

export function BrandMark({ brand, className, priority, sizes = "64px" }: { brand: BrandKey; className?: string; priority?: boolean; sizes?: string }) {
  const b = BRANDS[brand];
  return <Image src={b.mark.src} alt={b.alt} width={b.mark.w} height={b.mark.h} sizes={sizes} priority={priority} className={`object-contain ${className ?? ""}`} />;
}

export function BrandFull({ brand, className, sizes = "260px" }: { brand: BrandKey; className?: string; sizes?: string }) {
  const b = BRANDS[brand];
  return <Image src={b.full.src} alt={b.alt} width={b.full.w} height={b.full.h} sizes={sizes} className={`object-contain ${className ?? ""}`} />;
}
