# Vighnaharta Ortho & Neurocare, Latur — website

A fast, static, SEO-focused website for **Vighnaharta Ortho & Neurocare, Latur**: one hospital, one official logo, two specialty departments.

- **Official logo (the only logo used):** `public/logos/vighnaharta-orthopedic-joint-care.jpeg`. It is shown unmodified: object-contain, never cropped, recoloured or stretched.
- **Departments:** Orthopedic & Joint Care (green/navy accents) and Paediatric Neurology & Child Neuro Rehabilitation (teal/purple accents), plus Rehabilitation, which connects both.

There is no admin panel, CMS, database or backend API. Every page is prerendered at build time.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide React

## Run
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```
Set `NEXT_PUBLIC_SITE_URL=https://your-domain.in` in the hosting environment. It is used for canonical URLs, the sitemap and structured data.

## Editing content (no CMS)
All content lives in `src/data/`:

| File | What it holds |
|---|---|
| `hospital.ts` | Name, address, phone, **WhatsApp number**, booking link, timings, map, service areas, "why choose us", optional photos |
| `departments.ts` | The three departments' names, taglines and descriptions |
| `doctors.ts` | Doctor profiles (set `verified: true` only after checking every detail) |
| `services.ts` | Services per department (`VERIFIED` / `HIDDEN` sets) |
| `media.ts` | **Homepage hero video** (optional; an animated background is shown until set) |
| `faqs.ts`, `facilities.ts`, `articles.ts`, `gallery.ts` | Other content |
| `seo.ts` | Title, description and keywords for each page |

Anything in `[square brackets]` is a placeholder. It is highlighted in amber on the site and left out of structured data until it is replaced.

## Appointment enquiries
The form asks for patient name, phone, department, preferred date and time, and a message. It opens **WhatsApp** with a pre-filled message to `hospital.whatsapp`. If no number is set, the site offers `hospital.bookingUrl` (an external booking page) instead. If neither is set, visitors are asked to call. The site always says this is an enquiry and that the hospital will confirm the appointment.

## Homepage hero video
Save a short silent loop as `public/videos/hero.mp4` (plus `hero-poster.jpg`) and set `src`/`poster` in `src/data/media.ts`. Until then the hero shows a live, code-drawn animated background. Use the hospital's own footage where possible; keep `representative: true` for licensed stock footage. Never use footage of identifiable patients or AI-generated promotional footage (NMC 2026 guidelines).

## NMC compliance
See `REDESIGN-NOTES.md`. In short: no patient testimonials (removed), no success rates, patient counts, rankings or superlatives, doctors listed with qualifications exactly as supplied and a visible slot for the medical registration number.

## Homepage photography
The homepage hero (`src/components/home/HomeHero.tsx`) and the specialty showcase (`SpecialtyShowcase.tsx`) use four photo slots defined in `src/data/photos.ts`: heroMain (portrait 4:5), heroSecondary (square), orthopedic and paediatricNeurology (landscape 4:3). Put the files in `public/images/home/` and set each `src`. Until then, a labelled frame describing the required shot is shown. Keep `representative: true` for stock or staged photos, so the site labels them "Representative image" and never presents them as the hospital's own doctors or patients.

## Other images
Until real photographs are supplied, the site uses original SVG medical illustrations (`src/components/site/Illustrations.tsx`). To use photos, put the files in `public/images/` and set their paths in:
- `hospital.images` (hero, orthopedic, paediatricNeurology, rehabilitation)
- each doctor's `photoUrl`
- each facility's `imageUrl`
- `gallery.ts`

Next.js serves them as AVIF/WebP.

## SEO / AEO / GEO
- Metadata and canonical URL for every page
- Open Graph and Twitter cards, using a generated share image with the official logo
- `sitemap.xml` and `robots.txt`
- Breadcrumbs, semantic HTML and internal linking

Structured data:
- One `MedicalOrganization` + `MedicalClinic` hospital entity (`/#hospital`).
- Each department is a `MedicalClinic` whose `parentOrganization` is the hospital.
- `Physician` for verified doctors only, and `Service` for verified services only.
- Also `MedicalWebPage`, `BreadcrumbList`, `FAQPage` and `Article`.
