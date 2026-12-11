import type { Hospital } from "@/data/hospital";
import { real, telHref } from "@/lib/site";
import { Val } from "./Placeholder";

/** Both official hospital numbers as clickable tel: links. */
export function PhoneLinks({ s, className = "", linkClassName = "font-semibold hover:text-green", sep = " / " }: { s: Hospital; className?: string; linkClassName?: string; sep?: string }) {
  const nums = [s.phone, s.altPhone].filter((p): p is string => Boolean(real(p)));
  if (!nums.length) return <Val v={s.phone} />;
  return (
    <span className={className}>
      {nums.map((n, i) => (
        <span key={n}>
          {i > 0 && <span aria-hidden className="opacity-50">{sep}</span>}
          <a href={telHref(n)} className={`whitespace-nowrap ${linkClassName}`} aria-label={`Call Vighnaharta Ortho & Neurocare on ${n}`}>{n}</a>
        </span>
      ))}
    </span>
  );
}

/** Street address on one or more lines, from src/data/hospital.ts. PIN code shown only when supplied. */
export function AddressLines({ s }: { s: Hospital }) {
  return (
    <span>
      {s.address.line1}{real(s.address.line2) ? <>, {s.address.line2}</> : null}
      <br />
      {s.address.city}, {s.address.state}{real(s.address.postalCode) ? ` ${s.address.postalCode}` : ""}, India
    </span>
  );
}

export const HOURS_FALLBACK = "Please call for consultation timings";
