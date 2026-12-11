import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import type { Hospital } from "@/data/hospital";
import { NAV, real, telHref } from "@/lib/site";
import { AddressLines, HOURS_FALLBACK, PhoneLinks } from "./PhoneLinks";
import { BrandFull } from "./BrandLogos";

export function Footer({ s }: { s: Hospital }) {
  return (
    <footer className="relative overflow-hidden bg-night text-slate-200" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-green/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-14 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <p className="max-w-3xl font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-6xl">
            Bones, joints <span className="text-white/30">&amp;</span> <span className="text-gradient-brand">growing minds.</span>
          </p>
          <Link href="/book-appointment" className="vh-sheen inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-7 py-4 font-bold text-navy lg:self-auto">Request an appointment →</Link>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-stretch gap-1 rounded-[1.6rem] bg-white p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]" aria-label="Vighnaharta Ortho & Neurocare – home">
              <BrandFull brand="ortho" sizes="130px" className="h-auto w-1/2" />
              <span aria-hidden className="w-px bg-gradient-to-b from-transparent via-navy/15 to-transparent" />
              <BrandFull brand="neuro" sizes="130px" className="h-auto w-1/2" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-slate-300">A hospital in Latur, Maharashtra with two specialty departments: Orthopedic &amp; Joint Care and Paediatric Neurology &amp; Epilepsy, with Child Neuro Rehabilitation.</p>
            <ul className="mt-4 space-y-1 text-sm">
              <li><Link className="hover:text-white" href="/orthopedic-care">Orthopedic &amp; Joint Care →</Link></li>
              <li><Link className="hover:text-white" href="/paediatric-neurology">Paediatric Neurology →</Link></li>
              <li><Link className="hover:text-white" href="/rehabilitation">Rehabilitation →</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-white">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>)}
              <li><Link href="/book-appointment" className="hover:text-white">Book Appointment</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-white">Contact</p>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />
                <span>{s.name}<br /><AddressLines s={s} /></span>
              </p>
              <p className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden /><span><PhoneLinks s={s} linkClassName="hover:text-white" />{real(s.landline) && <><br /><a href={telHref(s.landline)} className="hover:text-white">{s.landline}</a> (landline)</>}</span></p>
              {real(s.social.instagram) && <p className="flex gap-2"><span className="mt-0.5 h-4 w-4 shrink-0 text-center text-teal" aria-hidden>◎</span><a href={s.social.instagram!} target="_blank" rel="noopener noreferrer" className="hover:text-white">@vighnahartaneurocare on Instagram</a></p>}
              {real(s.mapLink) && <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden /><a href={s.mapLink!} target="_blank" rel="noopener noreferrer" className="hover:text-white">Open in Google Maps ↗</a></p>}
              {real(s.email) && <p className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden /><a href={`mailto:${s.email}`} className="hover:text-white">{s.email}</a></p>}
              <p className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />{real(s.openingHours) ?? HOURS_FALLBACK}</p>
            </address>
          </div>

          <div>
            <p className="font-bold text-white">Serving patients from</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-xs">{s.serviceAreas.map((a) => <li key={a} className="rounded-full bg-white/10 px-3 py-1">{a}</li>)}</ul>
            <p className="mt-6 rounded-lg bg-white/5 p-3 text-xs leading-relaxed text-slate-300">{s.emergencyNote}</p>
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-400">Information on this website is factual and for general awareness. It does not replace a medical consultation, and makes no promise of cure or outcome. Prepared in line with the NMC Guidelines on Ethical Advertising &amp; Public Communication. 3D brain and bone images and animation are illustrations made from <a href="https://lifesciencedb.jp/bp3d/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">BodyParts3D</a>, © The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">CC Attribution-Share Alike 2.1 Japan</a>.</p>
      </div>

      {/* Copyright */}
      <div className="relative border-t border-white/10 bg-black/25">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <p className="text-sm text-slate-300">
            <span className="text-white/50">© 2026</span>{" "}
            <span className="notranslate font-display font-bold text-white">{s.officialName}</span>
            <span className="text-white/50">. All rights reserved.</span>
          </p>
          <a href="https://codewinxitsolution.com" target="_blank" rel="noopener" className="notranslate group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 py-1.5 pr-4 pl-1.5 text-xs text-slate-300 transition hover:border-saffron/60 hover:text-white">
            <span className="rounded-full bg-gradient-to-r from-saffron to-[#ff6f61] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase">Crafted by</span>
            <span className="font-display text-sm font-bold text-white">CodeWinx IT Solutions</span>
            <span className="text-white/40 group-hover:text-saffron">codewinxitsolution.com ↗</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
