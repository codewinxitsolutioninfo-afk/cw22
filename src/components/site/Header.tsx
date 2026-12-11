"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, ChevronDown, ChevronRight, Clock, Menu, Phone, X, MapPin } from "lucide-react";

function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}
import { LanguageToggle } from "./LanguageToggle";
import { HEADER_NAV, type NavLink } from "@/lib/site";
import { BrandMark } from "./BrandLogos";

type NavItem = (typeof HEADER_NAV)[number];
type Group = { label: string; children: NavLink[] };

/** Full department names shown in the Services dropdown. */
const SERVICE_LABELS: Record<string, string> = {
  "/orthopedic-care": "Orthopedic & Joint Care",
  "/paediatric-neurology": "Paediatric Neurology",
  "/rehabilitation": "Rehabilitation",
};

/** Header menu built from the shared HEADER_NAV, with "Gallery" placed just before "Contact Us". */
const MENU: NavItem[] = (HEADER_NAV.some((n) => "href" in n && n.href === "/gallery")
  ? HEADER_NAV
  : HEADER_NAV.flatMap((n): NavItem[] => ("href" in n && n.href === "/contact" ? [{ href: "/gallery", label: "Gallery" }, n] : [n]))
).map((n) => ("children" in n ? { ...n, children: n.children.map((c) => ({ ...c, label: SERVICE_LABELS[c.href] ?? c.label })) } : n));

const isGroup = (n: NavItem): n is Group => "children" in n;

/** Desktop Services dropdown: hover or click; ArrowDown/Up to move, Escape to close. */
const DEPT_MARK: Record<string, "ortho" | "neuro" | undefined> = { "/orthopedic-care": "ortho", "/paediatric-neurology": "neuro" };

function ServicesDropdown({ group, pathname, isActive, pill, onEnter }: { group: Group; pathname: string; isActive: (h: string) => boolean; pill?: React.ReactNode; onEnter?: () => void }) {
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const ref = useRef<HTMLLIElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = group.children.some((i) => isActive(i.href));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpenOn(null); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const show = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpenOn(pathname); };
  const hide = () => { closeTimer.current = setTimeout(() => setOpenOn(null), 140); };
  const focusItem = (i: number) => {
    const n = group.children.length;
    itemRefs.current[(i + n) % n]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = itemRefs.current.findIndex((el) => el === document.activeElement);
    if (e.key === "Escape") { setOpenOn(null); btnRef.current?.focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); if (!open) setOpenOn(pathname); requestAnimationFrame(() => focusItem(idx + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (idx >= 0) focusItem(idx - 1); }
  };

  return (
    <li ref={ref} className="relative" onMouseEnter={() => { show(); onEnter?.(); }} onMouseLeave={hide} onKeyDown={onKeyDown}
      onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget as Node)) setOpenOn(null); }}>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-menu"
        onClick={() => setOpenOn(open ? null : pathname)}
        className={`group relative flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${active || open ? "text-green" : "text-navy"}`}
      >
        {pill}<span className="relative">Services</span> <ChevronDown className={`relative h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-1/2 z-50 w-[23rem] origin-top -translate-x-1/2 pt-3"
          >
            <ul className="overflow-hidden rounded-3xl bg-white p-2 shadow-[0_30px_60px_-20px_rgba(16,44,74,0.35)] ring-1 ring-navy/6">
              {group.children.map((i, n) => (
                <li key={i.href}>
                  <Link
                    ref={(el) => { itemRefs.current[n] = el; }}
                    href={i.href}
                    aria-current={isActive(i.href) ? "page" : undefined}
                    className={`group/item flex items-center gap-3 rounded-xl px-3 py-3 outline-none transition-colors duration-200 focus-visible:bg-green-50 ${isActive(i.href) ? "bg-green-50" : "hover:bg-[#f4f8f5]"}`}
                  >
                    {DEPT_MARK[i.href] ? <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mist p-1.5"><BrandMark brand={DEPT_MARK[i.href]!} sizes="48px" className="h-full w-full" /></span> : <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50"><span className={`h-3 w-3 rounded-full ${i.dot ?? "bg-teal"}`} aria-hidden /></span>}
                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm font-bold transition-colors ${isActive(i.href) ? "text-green" : "text-navy group-hover/item:text-green"}`}>{i.label}</span>
                      {i.description && <span className="block text-xs text-muted">{i.description}</span>}
                    </span>
                    <ChevronRight className="h-4 w-4 -translate-x-1 text-green opacity-0 transition duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/** Slide-in mobile drawer with backdrop, focus handling, Escape to close and body scroll lock. */
function MobileDrawer({ open, onClose, isActive, phone, tel }: { open: boolean; onClose: () => void; isActive: (h: string) => boolean; phone: string; tel?: string }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const servicesActive = MENU.some((n) => isGroup(n) && n.children.some((c) => isActive(c.href)));
  const [servicesToggled, setServicesToggled] = useState<boolean | null>(null);
  const servicesOpen = servicesToggled ?? servicesActive;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; clearTimeout(t); document.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  const itemCls = (active: boolean) => `flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-colors ${active ? "bg-green-50 text-green" : "text-navy hover:bg-[#f4f8f5] hover:text-green"}`;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <motion.div className="absolute inset-0 bg-navy/30 backdrop-blur-[2px]" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} aria-hidden />
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col bg-white shadow-[-20px_0_50px_-20px_rgba(16,44,74,0.35)]"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-[#e3ece7] px-5 py-4">
              <span className="flex items-center gap-2.5">
                <BrandMark brand="ortho" sizes="44px" className="h-10 w-10" />
                <BrandMark brand="neuro" sizes="44px" className="h-9 w-10" />
                <span className="font-display text-base leading-tight font-extrabold text-navy">Vighnaharta<span className="block text-xs text-purple">Ortho &amp; Neurocare</span></span>
              </span>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy ring-1 ring-[#e3ece7] hover:text-green">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {MENU.map((n) =>
                  isGroup(n) ? (
                    <li key={n.label}>
                      <button type="button" aria-expanded={servicesOpen} aria-controls="mobile-services" onClick={() => setServicesToggled(!servicesOpen)} className={`w-full text-left ${itemCls(servicesActive)}`}>
                        Services <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      <AnimatePresence initial={false}>
                        {servicesOpen && (
                          <motion.div id="mobile-services" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                            <ul className="my-1 ml-4 space-y-1 border-l-2 border-[#e3ece7] pl-3">
                              {n.children.map((c) => (
                                <li key={c.href}>
                                  <Link href={c.href} aria-current={isActive(c.href) ? "page" : undefined} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-semibold ${isActive(c.href) ? "bg-green-50 text-green" : "text-navy hover:text-green"}`}>
                                    <span className={`h-2 w-2 rounded-full ${c.dot ?? "bg-green"}`} aria-hidden /> {c.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={n.href}>
                      <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={itemCls(isActive(n.href))}>
                        {n.label}
                        {isActive(n.href) && <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <div className="space-y-2 border-t border-[#e3ece7] p-4">
              <Link href="/book-appointment" className="flex items-center justify-center gap-2 rounded-full bg-green px-4 py-3.5 font-bold text-white shadow-[0_10px_24px_-12px_rgba(41,148,71,0.7)] hover:bg-[#23813d]">
                <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
              </Link>
              {tel ? (
                <a href={tel} className="flex items-center justify-center gap-2 rounded-full px-4 py-3 font-semibold text-navy ring-1 ring-[#e3ece7]"><Phone className="h-4 w-4 text-green" aria-hidden /> Call {phone}</a>
              ) : (
                <p className="flex items-center justify-center gap-1.5 py-1 text-sm text-muted"><MapPin className="h-4 w-4 text-green" aria-hidden /> Latur, Maharashtra</p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Header({ phone, tel, hours, instagram, mapLink }: { phone: string; tel?: string; hours?: string; instagram?: string | null; mapLink?: string | null }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeDrawer = useCallback(() => setOpenOn(null), []);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menu = MENU;
  const [hover, setHover] = useState<string | null>(null);
  const activeKey = menu.map((n) => (isGroup(n) ? (n.children.some((c) => isActive(c.href)) ? n.label : null) : isActive(n.href) ? n.href : null)).find(Boolean) ?? null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility bar: collapses on scroll */}
        <div className={`overflow-hidden transition-all duration-500 ${scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"} ${pathname === "/" ? "bg-night/50 backdrop-blur-sm" : "bg-night"}`}>
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[12.5px] text-white/75 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-5">
              <a href={mapLink ?? "#"} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 truncate hover:text-white md:inline-flex"><MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden /> Sawe Wadi, Latur 413531</a>
              {hours && <span className="hidden items-center gap-1.5 lg:inline-flex"><Clock className="h-3.5 w-3.5 text-saffron" aria-hidden /> {hours}</span>}
              {tel && <a href={tel} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#8fe3a1]"><Phone className="h-3.5 w-3.5 text-saffron" aria-hidden /> {phone}</a>}
            </div>
            <div className="flex items-center gap-3">
              {instagram && <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hidden hover:text-white sm:inline-flex"><Instagram className="h-4 w-4" /></a>}
              <LanguageToggle dark />
            </div>
          </div>
        </div>

        {/* Main bar: floating white dock so both logos show in their true colours */}
        <div className={`px-2 transition-all duration-500 sm:px-4 ${scrolled ? "pt-2" : "pt-2.5"}`}>
          <div className={`relative mx-auto flex max-w-[86rem] items-center justify-between gap-3 rounded-[1.4rem] bg-white/95 py-2 pr-2 pl-3 backdrop-blur-xl transition-shadow duration-500 sm:pl-4 ${overHero ? "shadow-[0_20px_50px_-20px_rgba(0,0,0,0.55)]" : "shadow-[0_18px_40px_-24px_rgba(11,36,66,0.45)] ring-1 ring-navy/6"}`}>
            {/* tri-colour hairline taken from the two logos */}
            <span aria-hidden className="absolute inset-x-6 -bottom-px h-[2px] rounded-full bg-gradient-to-r from-green via-saffron to-purple opacity-80" />

            <Link href="/" className="group flex min-w-0 items-center gap-2.5" aria-label="Vighnaharta Ortho & Neurocare, Latur – home">
              <span className="flex shrink-0 items-center">
                <BrandMark brand="ortho" priority sizes="56px" className="h-11 w-11 transition-transform duration-500 group-hover:-rotate-6 sm:h-[52px] sm:w-[52px]" />
                <span aria-hidden className="mx-1.5 h-9 w-px bg-gradient-to-b from-transparent via-navy/20 to-transparent" />
                <BrandMark brand="neuro" priority sizes="56px" className="h-10 w-11 transition-transform duration-500 group-hover:rotate-6 sm:h-[46px] sm:w-[54px]" />
              </span>
              <span className="min-w-0 leading-none">
                <span className="notranslate block font-display text-[1.2rem] font-extrabold tracking-[-0.02em] text-navy sm:text-[1.4rem]">Vighnaharta</span>
                <span className="notranslate mt-0.5 block bg-gradient-to-r from-green via-[#1f8a64] to-purple bg-clip-text font-display text-[0.82rem] font-extrabold tracking-[0.04em] whitespace-nowrap text-transparent uppercase sm:text-[0.9rem]">Ortho &amp; Neurocare</span>
                <span className="mt-1 hidden text-[9.5px] font-bold tracking-[0.16em] whitespace-nowrap text-muted uppercase 2xl:block">Latur · Bones, joints &amp; child neurology</span>
              </span>
            </Link>

            <nav aria-label="Main" className="hidden xl:block" onMouseLeave={() => setHover(null)}>
              <ul className="flex items-center">
                {menu.map((n) => {
                  const key = isGroup(n) ? n.label : n.href;
                  const on = isGroup(n) ? n.children.some((c) => isActive(c.href)) : isActive(n.href);
                  const pill = (hover ?? activeKey) === key ? (
                    <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className={`absolute inset-0 rounded-full ${hover && hover !== activeKey ? "bg-navy/[0.06]" : "bg-gradient-to-r from-green-50 to-purple-50 ring-1 ring-green/15"}`} />
                  ) : null;
                  return isGroup(n) ? (
                    <ServicesDropdown key={key} group={n} pathname={pathname} isActive={isActive} pill={pill} onEnter={() => setHover(key)} />
                  ) : (
                    <li key={key} onMouseEnter={() => setHover(key)}>
                      <Link href={n.href} aria-current={on ? "page" : undefined}
                        className={`relative block rounded-full px-3 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${on ? "text-green" : "text-navy"}`}>
                        {pill}<span className="relative">{n.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              {tel && (
                <a href={tel} aria-label={`Call ${phone}`} className="hidden h-11 w-11 items-center justify-center rounded-full bg-saffron-50 text-[#c46a06] ring-1 ring-saffron/25 transition hover:bg-saffron hover:text-white 2xl:inline-flex">
                  <Phone className="h-[18px] w-[18px]" aria-hidden />
                </a>
              )}
              <Link
                href="/book-appointment"
                className="vh-sheen hidden items-center gap-2 rounded-full bg-gradient-to-r from-green via-[#1f8a64] to-purple px-5 py-3 text-sm font-bold whitespace-nowrap text-white shadow-[0_12px_26px_-12px_rgba(109,50,168,0.8)] transition duration-300 hover:-translate-y-px hover:shadow-[0_16px_30px_-12px_rgba(41,148,71,0.9)] md:inline-flex"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
              </Link>
              <button
                type="button"
                onClick={() => setOpenOn(open ? null : pathname)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-green xl:hidden"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        <MobileDrawer open={open} onClose={closeDrawer} isActive={isActive} phone={phone} tel={tel} />
      </header>
      {pathname !== "/" && <div aria-hidden className="h-[124px]" />}
    </>
  );
}
