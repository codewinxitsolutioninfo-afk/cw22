import type { GalleryItem } from "./types";

/**
 * Real photographs of the centre, retouched (exposure, white balance, crop, sharpening) and saved under
 * /public/images/gallery/. Add more here. Never add photos of identifiable patients (NMC 2026 guidelines).
 */
export const gallery: GalleryItem[] = [
  { id: 1, title: "Clinic entrance, Sawe Wadi", imageUrl: "/images/gallery/clinic-entrance.webp", alt: "Entrance and signboard of Vighnaharta Ortho & Child Neurocare, Sawe Wadi, Latur", width: 1251, height: 907, area: "Exterior" },
  { id: 2, title: "Orthopedic consultation room", imageUrl: "/images/gallery/consultation-room-1.webp", alt: "Consultation room with doctor's desk and examination couch", width: 1203, height: 922, area: "OPD" },
  { id: 3, title: "Consultation room", imageUrl: "/images/gallery/consultation-room-2.webp", alt: "Bright consultation room with desk and chairs", width: 680, height: 949, area: "OPD" },
  { id: 4, title: "Waiting area", imageUrl: "/images/gallery/waiting-area.webp", alt: "Patient and family waiting area with seating", width: 765, height: 938, area: "Waiting" },
];
