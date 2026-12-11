import Link from "next/link";
import { CalendarCheck, Clock, Mail, MapPin, Phone, MessageCircle, Navigation } from "lucide-react";
import type { Hospital } from "@/data/hospital";
import { real } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { AddressLines, HOURS_FALLBACK, PhoneLinks } from "./PhoneLinks";

export function ContactBlock({ s }: { s: Hospital }) {
  const wa = whatsappLink(s.whatsapp, `Hello ${s.name}, Latur. I have a question.`);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h2 className="text-xl font-extrabold text-navy">{s.name}, Latur</h2>
        <address className="space-y-4 not-italic">
          <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden /><AddressLines s={s} /></p>
          <p className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden /><PhoneLinks s={s} linkClassName="font-semibold text-navy hover:text-teal" /></p>
          {real(s.email) && <p className="flex gap-3"><Mail className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden /><a className="text-navy hover:text-teal" href={`mailto:${s.email}`}>{s.email}</a></p>}
          <p className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden /><span className="whitespace-pre-line">{real(s.openingHours) ?? HOURS_FALLBACK}</span></p>
        </address>
        <div className="flex flex-wrap gap-3">
          <Link href="/book-appointment" className="inline-flex items-center gap-2 rounded-full bg-green px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"><CalendarCheck className="h-4 w-4" aria-hidden /> Book an appointment</Link>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"><MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp us</a>}
          {real(s.mapLink) && <a href={s.mapLink!} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-navy ring-1 ring-slate-300"><Navigation className="h-4 w-4" aria-hidden /> Get directions</a>}
        </div>
        <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{s.emergencyNote}</p>
      </div>
      <div className="min-h-80 overflow-hidden rounded-3xl bg-mist ring-1 ring-slate-200">
        {real(s.mapEmbedUrl) ? (
          <iframe title={`Map showing ${s.name}, Sawe Wadi, Latur`} src={s.mapEmbedUrl!} className="h-full min-h-80 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <div className="flex h-full min-h-72 flex-col items-center justify-center p-6 text-center">
            <MapPin className="h-10 w-10 text-teal" aria-hidden />
            <p className="mt-2 font-semibold text-navy">{s.name}, Latur, Maharashtra</p>
          </div>
        )}
      </div>
    </div>
  );
}
