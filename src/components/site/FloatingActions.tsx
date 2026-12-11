import { MapPin, Phone } from "lucide-react";
import type { Hospital } from "@/data/hospital";
import { real, telHref } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.31-1.96 1.36-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.58 1.97 1.09.97 2 1.27 2.29 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

/** Floating quick actions (bottom-right): WhatsApp, call and map. */
export function FloatingActions({ s }: { s: Hospital }) {
  const wa = whatsappLink(s.whatsapp, `Hello ${s.name}, Latur. I would like to ask about an appointment.`);
  const tel = telHref(s.phone);
  const map = real(s.mapLink);
  const items = [
    wa && { href: wa, label: "Chat on WhatsApp", cls: "bg-[#25D366]", icon: <WhatsAppIcon className="h-6 w-6" />, ext: true },
    tel && { href: tel, label: `Call ${s.phone}`, cls: "bg-navy", icon: <Phone className="h-5 w-5" aria-hidden />, ext: false },
    map && { href: map, label: "Open in Google Maps", cls: "bg-[#ea4335]", icon: <MapPin className="h-5 w-5" aria-hidden />, ext: true },
  ].filter(Boolean) as { href: string; label: string; cls: string; icon: React.ReactNode; ext: boolean }[];
  return (
    <nav aria-label="Quick contact" className="notranslate fixed right-3 bottom-4 z-40 flex flex-col gap-2.5 sm:gap-3 sm:right-6 sm:bottom-6">
      {items.map((it, i) => (
        <a key={it.label} href={it.href} {...(it.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={it.label}
          className={`group relative flex h-11 w-11 items-center sm:h-12 sm:w-12 justify-center rounded-full text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.55)] ring-2 ring-white transition hover:scale-110 ${it.cls}`}>
          {i === 0 && <span className="vh-ping-soft absolute inset-0 rounded-full bg-[#25D366]/50" aria-hidden />}
          <span className="relative">{it.icon}</span>
          <span className="pointer-events-none absolute right-full mr-3 rounded-full bg-night px-3 py-1.5 text-xs font-semibold whitespace-nowrap opacity-0 transition group-hover:opacity-100">{it.label}</span>
        </a>
      ))}
    </nav>
  );
}
