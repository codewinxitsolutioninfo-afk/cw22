/**
 * Homepage hero video.
 *
 * HOW TO ADD A VIDEO (about 2 minutes):
 *   1. Save a short, silent, looping clip (8–20 s, 1920×1080, H.264 MP4, ideally under 6 MB) as
 *      /public/videos/hero.mp4  (optionally also /public/videos/hero.webm).
 *   2. Save a still frame from it as /public/videos/hero-poster.jpg.
 *   3. Set `src` (and `webm` / `poster`) below.
 *
 * Until `src` is set, the hero shows an animated, code-drawn background (no video file needed).
 *
 * NMC (Guidelines on Ethical Advertising & Public Communication, 2026):
 *   - Prefer the hospital's OWN footage of its building, OPD, therapy area or equipment.
 *   - Do NOT use footage of identifiable patients, "before/after" results or surgery outcomes.
 *   - Do NOT use AI-generated promotional footage.
 *   - If you use licensed stock footage (e.g. Pexels / Pixabay / Mixkit licence), keep
 *     `representative: true` so the site shows a small "Representative footage" label.
 */
export const heroVideo = {
  // 3D anatomical animation of real human brain and bone models (brain, knee, lumbar spine) built from the
  // BodyParts3D database (© The Database Center for Life Science, CC BY-SA 2.1 Japan). No people, no text.
  // The attribution is shown in the footer; keep it if this video stays.
  src: "/videos/hero.mp4" as string | null,
  webm: "/videos/hero.webm" as string | null,
  poster: "/videos/hero-poster.jpg" as string | null,
  representative: true,
  /** Small label shown under the doctor cards. */
  label: "3D anatomical illustration (brain, knee, spine) · models: BodyParts3D (CC BY-SA)",
};
