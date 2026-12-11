"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ExternalLink, MessageCircle, Phone, Send } from "lucide-react";
import { APPOINTMENT_DEPARTMENTS, TIME_SLOTS, hospital } from "@/data/hospital";
import { real, telHref } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

const input = "mt-1 block w-full rounded-xl border-0 bg-white px-4 py-3 text-ink ring-1 ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-teal focus:outline-none";
const label = "block text-sm font-semibold text-navy";

/**
 * Appointment ENQUIRY form. No database: on submit it opens WhatsApp with a pre-filled message
 * to the hospital's number (src/data/hospital.ts → whatsapp). An external booking link can be
 * configured instead (bookingUrl). It never tells the patient the appointment is confirmed.
 */
export function AppointmentForm({ defaultDepartment }: { defaultDepartment?: string }) {
  const sp = useSearchParams();
  const fromQuery = sp.get("department");
  const initialDept = APPOINTMENT_DEPARTMENTS.find((d) => d === fromQuery) ?? defaultDepartment ?? "";
  const [sentLink, setSentLink] = useState<string | null>(null);
  const hasWhatsApp = Boolean(whatsappLink(hospital.whatsapp, "x"));
  const tel = telHref(hospital.phone);
  const phones = [hospital.phone, hospital.altPhone].filter((p): p is string => Boolean(real(p)));
  const bookingUrl = real(hospital.bookingUrl);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const text = [
      `Appointment enquiry – ${hospital.name}, Latur`,
      `Patient name: ${f.patientName}`,
      `Phone: ${f.phone}`,
      `Department: ${f.department}`,
      f.preferredDate && `Preferred date: ${f.preferredDate}`,
      f.preferredTime && `Preferred time: ${f.preferredTime}`,
      f.message && `Message: ${f.message}`,
      "",
      "I understand this is an enquiry and the appointment is confirmed only when the hospital contacts me.",
    ].filter((x) => x !== undefined && x !== "").join("\n");
    const link = whatsappLink(hospital.whatsapp, text);
    if (!link) return;
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  }

  if (sentLink) {
    return (
      <div role="status" className="rounded-2xl bg-green-50 p-6 ring-1 ring-green/30">
        <MessageCircle className="h-8 w-8 text-green" aria-hidden />
        <h3 className="mt-3 text-xl font-extrabold text-navy">WhatsApp has opened with your enquiry.</h3>
        <p className="mt-2 text-muted">Please press <strong>Send</strong> in WhatsApp. This is an appointment <strong>enquiry</strong>, not a confirmed appointment. Our team will contact you to confirm the date and time.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={sentLink} target="_blank" rel="noopener noreferrer" className="rounded-full bg-green px-5 py-2.5 text-sm font-bold text-white">Open WhatsApp again</a>
          <button type="button" onClick={() => setSentLink(null)} className="rounded-full px-5 py-2.5 text-sm font-bold text-navy ring-1 ring-slate-300">Send another enquiry</button>
        </div>
        <p className="mt-4 text-sm text-muted">For emergencies, call 108 or visit the nearest emergency department.</p>
      </div>
    );
  }

  return (
    <div>
      {!hasWhatsApp && (
        <div className="mb-5 rounded-xl bg-teal-50 p-4 text-sm text-navy ring-1 ring-teal/20">
          {bookingUrl ? (
            <p>Book online using the hospital&apos;s booking page:{" "}
              <a href={bookingUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-bold underline">Open booking page <ExternalLink className="h-3.5 w-3.5" aria-hidden /></a>
            </p>
          ) : (
            <p>
              Online enquiries will open soon. To request an appointment now, please call{" "}
              {phones.map((n, i) => (
                <span key={n}>{i > 0 && " or "}<a href={telHref(n)} className="font-bold whitespace-nowrap underline">{n}</a></span>
              ))}.
            </p>
          )}
        </div>
      )}
      <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="patientName" className={label}>Patient name *</label>
          <input id="patientName" name="patientName" required minLength={2} maxLength={120} autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone number *</label>
          <input id="phone" name="phone" type="tel" required inputMode="tel" pattern="[0-9+\-\s()]{8,20}" autoComplete="tel" placeholder="10-digit mobile number" className={input} />
        </div>
        <div>
          <label htmlFor="department" className={label}>Department *</label>
          <select id="department" name="department" required defaultValue={initialDept} className={input}>
            <option value="" disabled>Select a department</option>
            {APPOINTMENT_DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="preferredDate" className={label}>Preferred date</label>
          <input id="preferredDate" name="preferredDate" type="date" onFocus={(e) => (e.currentTarget.min = new Date().toISOString().slice(0, 10))} className={input} />
        </div>
        <div>
          <label htmlFor="preferredTime" className={label}>Preferred time</label>
          <select id="preferredTime" name="preferredTime" defaultValue="" className={input}>
            <option value="">No preference</option>
            {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>Message</label>
          <textarea id="message" name="message" rows={4} maxLength={1500} placeholder="Briefly describe the concern (for a child, please mention age)." className={input} />
        </div>
        <div className="sm:col-span-2">
          <p className="mb-3 text-xs text-muted">This sends an appointment <strong>enquiry</strong> to the hospital on WhatsApp. Your appointment is confirmed only when our team contacts you. Please do not use this form for emergencies.</p>
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={!hasWhatsApp} className="inline-flex items-center justify-center gap-2 rounded-full bg-green px-6 py-3.5 font-bold text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-50">
              <Send className="h-4 w-4" aria-hidden /> Send enquiry on WhatsApp
            </button>
            {tel && <a href={tel} className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold text-navy ring-1 ring-slate-300"><Phone className="h-4 w-4" aria-hidden /> Call instead</a>}
          </div>
        </div>
      </form>
    </div>
  );
}
