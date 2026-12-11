# Vighnaharta Hospital website: 2026 redesign

Same stack as before (Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion, Lucide). All content still lives in `src/data/`. Run with `npm install && npm run dev`.

## What changed

### Look and feel
- New visual identity: deep navy "night" base, logo green, a saffron accent taken from the logo's orange arc, purple/teal for paediatric neurology. Display type: Bricolage Grotesque; body: Plus Jakarta Sans.
- Floating glass header that sits transparent over the homepage hero and turns into a white pill on scroll.
- Inner pages get a matching dark hero with a department-coloured glow; cards, FAQs, CTA band and footer restyled.

### Homepage (new sections, in order)
1. **Cinematic hero**: full-screen, with a slot for a background video (`src/data/media.ts`). Until a video is added, a live animated "neural field" (canvas) in brand colours reacts to the mouse. Rotating line: "Specialist care for bones & joints / fractures & injuries / the spine / sports injuries / childhood epilepsy / child development". Orbiting specialty icons, an ECG line, and two "department door" cards.
2. **Rolling fact counters** (odometer digits): departments, specialist doctors, fellowships, conditions & services listed, towns in the area. Every number is counted from `src/data`, so it stays true.
3. **Conditions marquee**: two rows sliding in opposite directions.
4. **Orthopedic body map**: an interactive skeleton. Tap a glowing joint (shoulder, spine, hip, wrist, hand, knee) to open the matching service with "consider seeing a doctor if" points.
5. **Paediatric neurology constellation**: conditions orbit a brain icon with signals travelling along the links; hover/tap opens the detail card.
6. **Doctor credential ladders**: each qualification as a rung (Degree, Post-graduate, Fellowship, Training), areas of work, and the medical registration slot.
7. **Sticky stacking cards** for the hospital's verified strengths.
8. **Facilities bento grid**: confirmed facilities as bold tiles; unconfirmed ones in a separate "being confirmed" strip.
9. **"How a visit works"** journey with a progress line that fills as you scroll.
10. **Reach orbit**: Latur at the centre, the service-area towns on slowly turning rings.
11. **Visit pass**: address, phones, timings and map laid out like a ticket.
12. Health articles, FAQs, and an appointment section on a dark band.

All motion respects "reduce motion" settings.

## NMC compliance (Guidelines on Ethical Advertising & Public Communication, Oct 2026)
Removed or changed:
- **Patient testimonials section and data file removed.** The guidelines prohibit testimonials/success stories to promote services, and say consent does not make them acceptable.
- **"Advanced Accident & Fracture Treatment" renamed "Accident & Fracture Treatment"** (self-praising adjective).
- **Hero "Expert Care. Better Movement. Brighter Futures."** replaced with factual wording (implied outcomes).
- **Articles heading "Simple, trusted guidance"** changed to "Plain-language health guides" ("trusted" is a listed comparative claim).
- Final CTA "Your journey towards better health starts here" dropped.

Kept / added:
- Facts show only what the hospital offers (no patient numbers, success rates, rankings or "best/No.1" claims). A note under the counters says so.
- Doctor directory shows recognised qualifications exactly as supplied, specialty, and a **visible medical registration slot** (amber placeholder until the numbers are supplied).
- Stock or staged media must be labelled "Representative image/footage"; no AI-generated promotional media; no identifiable patients.
- Footer disclaimer: factual information only, no promise of cure or outcome.
- Unverified facilities and services stay hidden or clearly marked "to be confirmed", as before.

## Still needed from the hospital
See `HANDOVER.md` (registration numbers, OPD timings, photos, optional hero video, PIN code, WhatsApp number).

## Round 2 changes
- **Hero:** the animated network/orbit background is replaced by a slow cross-fading slideshow of the centre's own photographs (consultation room, entrance, waiting area) under a navy gradient. Doctor credential cards sit on the right, and a white quick-info bar shows phone, address and timings. A video can still be set in `src/data/media.ts`.
- **Navbar:** top info bar (address, timings, phone, Instagram, EN/मराठी). It collapses on scroll. The pill navigation now includes **Home** and **Gallery**.
- **Gallery page:** retouched photos (exposure, white balance, crop, sharpening) with filters and a keyboard-friendly lightbox. A homepage "A look inside" mosaic links to it. The physiotherapy-room photo was left out because the room was cluttered (boxes, bucket, loose cables). Re-shoot it after tidying.
- **Floating buttons:** WhatsApp, call and Google Maps, bottom right.
- **English/मराठी:** the toggle uses Google Website Translator (machine translation, whole site, remembered across pages). Have a Marathi speaker check key medical pages. It only works on the live site, not offline.
- **One screen per section:** on desktop each homepage section fills the viewport, with the content centred.
- **SEO:** the official name "Vighnaharta Ortho and Child Neuro Care and Rehabilitation Centre, Latur" and alternate names are in structured data. The address now matches Google ("Near Ashok Hotel, Opposite Rama Cinema, Sawe Wadi, Latur 413531"). The landline 02382 350443 and Instagram are in `sameAs`, plus clinic photos as images and Open Graph, an ImageGallery schema, Marathi keywords, geo meta, and author/creator tags.
- **Footer:** "© 2026 Vighnaharta Ortho and Child Neuro Care and Rehabilitation Centre, Latur", plus a "Crafted by CodeWinx IT Solutions" badge linking to codewinxitsolution.com.

### Deliberately not shown (NMC)
- The **Google rating (4.9 / 17 reviews) and the review quotes** ("best clinic", "amazing" results). The NMC 2026 guidelines prohibit patient testimonials, reviews used for promotion and "best" claims. Showing the rating is itself a review-based endorsement, so the site links to the Google Maps listing without the stars.

### To confirm with the hospital
- **WhatsApp number:** the main mobile 92847 10724 is assumed (`whatsapp` in `src/data/hospital.ts`).
- **OPD hours:** listings disagree. Google says "Opens 10 AM". Justdial shows Mon 10 AM–1 PM for the neurocare centre, and a separate orthopedic clinic in Vikas Nagar/Khadgaon has other hours. The site says "Opens 10 AM · call to confirm OPD timings" until confirmed. Fill `openingHoursSchema` once final.
- **The Vikas Nagar, Khadgaon orthopedic clinic:** if it is the same doctor's second location, it can be added as a second address.

## Round 5 – dual-logo header, slide-style sections

- **Both official logos** (Orthopedic & Joint Care, Paediatric Neurology) are in `public/logos/` as `*-mark` (emblem) and `*-full` (with name), white background removed, artwork unchanged. Component: `src/components/site/BrandLogos.tsx`.
- **Header**: a floating white dock (so both logos show in their true colours) with both emblems, a tri-colour line (green → saffron → purple) from the logos, a sliding hover pill in the nav, a Services menu that shows each department's logo, and a green-to-purple Book Appointment button.
- **Fewer boxes, more motion**:
  - Doctors: logo tabs plus a swipeable slider (`DoctorsSlider.tsx`), with qualifications shown on a timeline line.
  - About: points slide sideways as you scroll down on desktop, and are swipeable on phones (`WhyHorizontal.tsx`).
  - Facilities: auto-advancing sliding panels (`FacilitiesPanels.tsx`).
  - Articles: a swipe rail with arrows (`ArticlesSection.tsx`).
  - Hero contact strip: no longer a white box.
- **Footer**: both full logos.
- **Colours**: `--color-purple` is now #6d32a8 and `--color-magenta` #d1347f, to match the neuro logo.
- **NMC**: still no ratings, reviews, testimonials, outcome claims or superlatives. Doctor slides show only directory facts.

## Round 6: ortho and neuro mix, opening intro, page heroes

- **Name** is now "Vighnaharta Ortho & Neurocare" across the site, SEO and schema. The legal name in the copyright line is unchanged. The logo artwork still reads "Hospital" because it is the hospital's own file.
- **Hero video** (`public/videos/hero.*`, 32 s): a real 3D brain (blue, with red activity) alternates with the knee and lumbar spine. The hero's rotating words now alternate between ortho and neuro.
- **Opening intro** (`IntroSplash.tsx` plus CSS in globals): a knee and a brain come together, an EEG line draws, the name appears and the curtain lifts. It runs once per browser session, lasts about 3 s, and uses pure CSS so it never blocks the page.
- **Child neuro section** (`NeuroBrainScan.tsx`): dark scan style with the 3D brain in the centre and conditions on both sides. It auto-cycles, and the details appear below.
- **Gallery** (`GalleryTeaser.tsx`): a 3D coverflow slider that you can drag, step with arrows, or leave to auto-play.
- **Inner page heroes** (`PageHero.tsx`): an eyebrow, a 3D render (knee, brain, spine or both), two buttons, and a quick-info line with address, phone and timings.
- **3D stills** are in `public/images/3d/`. The brain, knee and spine come from BodyParts3D (CC BY-SA 2.1 JP), credited in the footer.

## Round 7: a unique hero for every inner page

The hero components live in `src/components/heroes/`. The old shared `PageHero` has been removed.

| Page | Hero |
|---|---|
| Orthopedic Care | 3D knee with anatomy labels (femur, patella, tibia, fibula), plus a services ticker |
| Paediatric Neurology | 3D brain with lobe labels, a live EEG trace, and the conditions list |
| Rehabilitation | Light teal hero with an animated four-step therapy path |
| About | Editorial "Bones & brains, under one roof" headline, two department panels and inline facts |
| Doctors | Two tilted specialist "ID" slabs that straighten on hover |
| Doctor profile | Full-bleed split: large monogram in department colours, qualifications beside it |
| Gallery | Moving columns of the centre's real photos behind the title |
| Facilities | Blueprint-style grid with an architect-style legend of facilities |
| Contact | Large tap-to-call numbers, WhatsApp and directions buttons, and a radar of nearby towns |
| Book Appointment | Bright gradient with three animated steps and a "Start the enquiry" jump |
| Health Articles | "Health journal" magazine cover with topic links and stacked newest guides |
| Article | Clean reading header with read time and a reading-progress bar |
| Service | Glowing icon and a "When to see a doctor" list in the hero |

Shared parts (`heroes/shared.tsx`): shell, breadcrumbs, call-to-action buttons and the address/phone/timings strip.
