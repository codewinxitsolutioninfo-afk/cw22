export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** A value is a placeholder if it is empty or wrapped in square brackets. */
export function isPlaceholder(v?: string | null): boolean {
  if (!v) return true;
  const t = v.trim();
  return t === "" || t.startsWith("[");
}

/** Return the value only if it is real (not a placeholder). */
export function real(v?: string | null): string | undefined {
  return isPlaceholder(v) ? undefined : v!.trim();
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function telHref(phone?: string | null) {
  const r = real(phone);
  return r ? `tel:${r.replace(/[^+\d]/g, "")}` : undefined;
}

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/orthopedic-care", label: "Orthopedic Care" },
  { href: "/paediatric-neurology", label: "Paediatric Neurology" },
  { href: "/rehabilitation", label: "Rehabilitation" },
  { href: "/doctors", label: "Doctors" },
  { href: "/facilities", label: "Facilities" },
  { href: "/health-articles", label: "Health Articles" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export type NavLink = { href: string; label: string; description?: string; dot?: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

/** Header navigation: department pages grouped under a "Services" dropdown. */
export const SERVICES_NAV: NavLink[] = [
  { href: "/orthopedic-care", label: "Orthopedic Care", description: "Bone, joint & spine care", dot: "bg-green" },
  { href: "/paediatric-neurology", label: "Paediatric Neurology", description: "Child neuro care & development", dot: "bg-purple" },
  { href: "/rehabilitation", label: "Rehabilitation", description: "Physiotherapy & recovery support", dot: "bg-teal" },
];

export const HEADER_NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { label: "Services", children: SERVICES_NAV },
  { href: "/doctors", label: "Doctors" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/health-articles", label: "Articles" },
  { href: "/contact", label: "Contact Us" },
];
