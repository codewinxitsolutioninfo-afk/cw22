import Image from "next/image";
import { hospital } from "@/data/hospital";

/**
 * The single official website logo (Vighnaharta Ortho & Neurocare – Orthopedic & Joint Care).
 * Displayed exactly as supplied: object-contain, white backdrop, never cropped, recoloured or stretched.
 */
export function HospitalLogo({ className, priority, sizes = "64px" }: { className?: string; priority?: boolean; sizes?: string }) {
  const { src, width, height, alt } = hospital.logo;
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className={`bg-white object-contain ${className ?? ""}`} />;
}
