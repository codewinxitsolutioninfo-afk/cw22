/**
 * Homepage photography.
 *
 * Put image files in /public/images/home/ and set `src` (e.g. "/images/home/hero-orthopedic.webp").
 * Until a file is set, an elegant labelled photo frame is shown in its place.
 *
 * Use the hospital's OWN photographs where possible. If licensed stock photos are used
 * (e.g. Pexels / Unsplash licence), keep `representative: true` so the site labels them as
 * representative images and they are never presented as the hospital's actual doctors or patients.
 */
export type Photo = {
  src: string | null;
  alt: string;
  /** CSS object-position for art-directed cropping, e.g. "60% 30%". */
  position?: string;
  /** What the photo should show (used for the placeholder and as a brief for the photographer). */
  brief: string;
  /** true for stock or staged photography: shows a small "Representative image" note. */
  representative: boolean;
  /** Orientation and minimum size, shown on the placeholder so the right photo is supplied. */
  spec?: string;
  /** Where to save the file in the project. */
  file?: string;
  credit?: string;
};

export const photos = {
  /** Dominant hero image, portrait ~4:5, at least 1400×1750 px. */
  heroMain: {
    src: null,
    alt: "Orthopedic specialist examining a patient's knee at Vighnaharta Ortho & Neurocare, Latur",
    position: "50% 35%",
    brief: "Orthopedic specialist with a patient",
    representative: true,
    spec: "Portrait 4:5 · min 1400×1750 px",
    file: "public/images/home/hero-orthopedic.webp",
  } as Photo,
  /** Secondary hero image, square ~1:1, at least 900×900 px. */
  heroSecondary: {
    src: null,
    alt: "Paediatric doctor gently interacting with a young child",
    position: "50% 40%",
    brief: "Paediatric doctor interacting with a child",
    representative: true,
    spec: "Square 1:1 · min 900×900 px",
    file: "public/images/home/hero-paediatric.webp",
  } as Photo,
  /** Specialty showcase, landscape ~4:3, at least 1400×1050 px. */
  orthopedic: {
    src: null,
    alt: "Orthopedic consultation and joint care",
    position: "50% 40%",
    brief: "Orthopedic consultation or joint physiotherapy",
    representative: true,
    spec: "Landscape 4:3 · min 1400×1050 px",
    file: "public/images/home/orthopedic-care.webp",
  } as Photo,
  paediatricNeurology: {
    src: null,
    alt: "Child rehabilitation and physiotherapy session",
    position: "50% 40%",
    brief: "Child physiotherapy / neuro rehabilitation session",
    representative: true,
    spec: "Landscape 4:3 · min 1400×1050 px",
    file: "public/images/home/paediatric-neurology.webp",
  } as Photo,
  /** About section, main image: portrait ~4:5. Use the hospital's own photo. */
  aboutMain: {
    src: null,
    alt: "Entrance of Vighnaharta Ortho & Neurocare, Latur",
    position: "50% 50%",
    brief: "Hospital building exterior or main entrance",
    representative: false,
    spec: "Portrait 4:5 · min 1200×1500 px",
    file: "public/images/home/hospital-exterior.webp",
  } as Photo,
  /** About section, detail image: landscape ~4:3. */
  aboutDetail: {
    src: null,
    alt: "Reception and front desk at Vighnaharta Ortho & Neurocare",
    position: "50% 50%",
    brief: "Reception / front desk with staff",
    representative: false,
    spec: "Landscape 4:3 · min 1000×750 px",
    file: "public/images/home/reception.webp",
  } as Photo,
  /** Facilities section, large image: landscape ~16:10. */
  facilityRehab: {
    src: null,
    alt: "Rehabilitation and physiotherapy area at Vighnaharta Ortho & Neurocare",
    position: "50% 50%",
    brief: "Rehabilitation & physiotherapy area with equipment",
    representative: false,
    spec: "Landscape 16:10 · min 1600×1000 px",
    file: "public/images/home/rehabilitation-area.webp",
  } as Photo,
  facilityOpd: {
    src: null,
    alt: "Consultation room at Vighnaharta Ortho & Neurocare",
    position: "50% 50%",
    brief: "Consultation room (OPD)",
    representative: false,
    spec: "Landscape 4:3 · min 1000×750 px",
    file: "public/images/home/consultation-room.webp",
  } as Photo,
  facilityChild: {
    src: null,
    alt: "Child-friendly therapy and waiting area",
    position: "50% 50%",
    brief: "Child-friendly therapy room or family waiting area",
    representative: false,
    spec: "Landscape 4:3 · min 1000×750 px",
    file: "public/images/home/child-therapy-area.webp",
  } as Photo,
};
