# Information the hospital must provide

Everything below is currently a visible placeholder on the site. Once verified, enter it in the files under `src/data/` (see README).

## Hospital information (`src/data/hospital.ts`)
- [ ] Full street address and PIN code (exactly as on Google Business Profile)
- [ ] Main phone number and alternate number
- [ ] **WhatsApp number for appointment enquiries** (or an external booking link)
- [ ] Email address
- [ ] OPD days and timings (per department if different)
- [ ] Google Maps embed URL, Maps link, latitude/longitude
- [ ] Google Business Profile URL and social media links
- [ ] Registered legal name, year established, short history / mission
- [ ] Verified "Why choose us" strengths (only facts the hospital can stand behind)
- [ ] Confirm service-area towns (currently: Latur, Ausa, Nilanga, Udgir, Ahmedpur, Chakur, Renapur, Osmanabad (Dharashiv), Beed, Nanded)

## Doctors (`src/data/doctors.ts`) — one each for Orthopedics (Sir) and Paediatric Neurology (Mam)
- [ ] Full name
- [ ] Qualifications and fellowships
- [ ] Medical Council registration number
- [ ] Years of experience
- [ ] Special interests
- [ ] Short biography (approved by the doctor)
- [ ] Professional photograph
- [ ] Languages spoken and consultation hours
- Then set `verified: true`.

## Services (`src/data/services.ts`)
- [ ] Confirm which listed services are actually available (add to `VERIFIED`), hide the rest (add to `HIDDEN`), add any missing ones.
  Especially confirm: joint replacement, arthroscopy, EEG, occupational & speech therapy.

## Facilities & gallery
- [ ] Confirm each facility (OPD, rehab area, diagnostics, inpatient beds, OT, pharmacy, waiting area)
- [ ] Real photographs of the hospital, facilities and teams (with consent of anyone pictured)

## Other
- [ ] Rehabilitation referral policy (FAQ answer)
- [ ] A doctor to review the two starter health articles and be named as reviewer
- [ ] Favicon (a square export of the official logo, if the hospital approves)
- [ ] Homepage photographs (each slot on the site shows "Photo needed" with the shot, size and file path). Save files under `public/`, then set `src` in `src/data/photos.ts`:
  - Hero: orthopedic specialist with a patient, portrait 4:5, min 1400×1750 → `public/images/home/hero-orthopedic.webp`
  - Hero: paediatric doctor with a child, square, min 900×900 → `public/images/home/hero-paediatric.webp`
  - Specialties: orthopedic consultation or joint physiotherapy, landscape 4:3, min 1400×1050 → `public/images/home/orthopedic-care.webp`
  - Specialties: child physiotherapy / neuro rehab session, landscape 4:3, min 1400×1050 → `public/images/home/paediatric-neurology.webp`
  - About: hospital exterior or main entrance, portrait 4:5, min 1200×1500 → `public/images/home/hospital-exterior.webp`
  - About: reception / front desk with staff, landscape 4:3, min 1000×750 → `public/images/home/reception.webp`
  - Facilities: rehabilitation & physiotherapy area, landscape 16:10, min 1600×1000 → `public/images/home/rehabilitation-area.webp`
  - Facilities: consultation room (OPD), landscape 4:3, min 1000×750 → `public/images/home/consultation-room.webp`
  - Facilities: child-friendly therapy room or waiting area, landscape 4:3, min 1000×750 → `public/images/home/child-therapy-area.webp`
  - Doctors: one professional portrait per doctor, 4:5, min 800×1000 → `public/images/doctors/<slug>.webp`, then set `photoUrl` in `src/data/doctors.ts`
  - Articles: one cover per article, 16:9, min 1200×675 → `public/images/articles/<slug>.webp`, then set `coverUrl` in `src/data/articles.ts`
  - Map: Google Maps embed URL → `mapEmbedUrl` and `mapLink` in `src/data/hospital.ts`
- [ ] Domain name

## Technical (for whoever deploys)
- [ ] GitHub repository to push the code to
- [ ] Hosting (e.g. Vercel, Netlify or any Node.js host) and the domain name
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production URL


## Verified data added (7 Dec 2026, from the hospital brochure)
Address, both phone numbers, both doctors (qualifications and specialization), orthopedic services and paediatric neurology conditions/services.

Still needed from the hospital:
- [ ] PIN code (`address.postalCode` in `src/data/hospital.ts`). Also confirm the address wording: "Samor" means "opposite", so "Opposite Rama Shopping" may read better.
- [ ] Which number (if any) is on WhatsApp → `whatsapp` in `src/data/hospital.ts` (turns on the online enquiry form)
- [ ] OPD / consultation timings, email
- [ ] Confirm the 24-hour emergency and 24-hour pharmacy are CURRENT → set `verified: true` in `src/data/facilities.ts` (hidden until then)
- [ ] Confirm physiotherapy, orthopedic rehabilitation and occupational & speech therapy (shown as "Availability to be confirmed")
- [ ] Exact Google Maps embed from the Google Business Profile (current map uses the address search)
- [ ] Mission & vision, year established
- [ ] Doctor medical-council registration numbers and languages (optional; hidden while empty)
- [ ] A doctor to review each health article (`reviewedBy` in `src/data/articles.ts`)


## Added with the 2026 redesign
- [ ] **Medical Council registration number for each doctor** (`registrationNo` in `src/data/doctors.ts`). It is now shown on every doctor card as "[Registration no. to be added]" until filled in.
- [ ] Optional hero video: `public/videos/hero.mp4` + poster, then set `src/data/media.ts` (see README).
- Patient testimonials are no longer collected or shown: the NMC Guidelines on Ethical Advertising & Public Communication (2026) prohibit them, even with consent.
