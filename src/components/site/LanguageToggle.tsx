"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import { Languages } from "lucide-react";

declare global {
  interface Window { googleTranslateElementInit?: () => void; google?: { translate?: { TranslateElement: new (o: object, id: string) => unknown } } }
}

function writeCookie(value: string) {
  document.cookie = value;
}

const readLang = () => (typeof document !== "undefined" && /googtrans=\/en\/mr/.test(document.cookie) ? "mr" : "en");

/**
 * English ⇄ मराठी switch. Uses Google Website Translator (machine translation of the whole page).
 * The choice is kept in the standard "googtrans" cookie, so it carries across pages.
 * For medical content, have a Marathi speaker review key pages; for hand-written Marathi, replace this with next-intl.
 */
export function LanguageToggle({ dark }: { dark?: boolean }) {
  const [lang, setLang] = useState<"en" | "mr">("en");
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate) new window.google.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "en,mr", autoDisplay: false }, "google_translate_element");
    };
    const id = requestAnimationFrame(() => setLang(readLang()));
    return () => cancelAnimationFrame(id);
  }, []);

  const set = (l: "en" | "mr") => {
    if (l === lang) return;
    const host = location.hostname;
    const v = l === "mr" ? "/en/mr" : "/en/en";
    writeCookie(`googtrans=${v}; path=/`);
    writeCookie(`googtrans=${v}; path=/; domain=${host}`);
    if (host.split(".").length > 1) writeCookie(`googtrans=${v}; path=/; domain=.${host.split(".").slice(-2).join(".")}`);
    location.reload();
  };

  const base = dark ? "ring-white/25 text-white/80" : "ring-navy/10 text-navy";
  return (
    <>
      <div className={`notranslate inline-flex items-center gap-0.5 rounded-full p-0.5 text-[12px] font-bold ring-1 ${base}`} translate="no" role="group" aria-label="Language">
        <Languages className="mx-1 h-3.5 w-3.5 opacity-70" aria-hidden />
        {(["en", "mr"] as const).map((l) => (
          <button key={l} type="button" onClick={() => set(l)} aria-pressed={lang === l}
            className={`rounded-full px-2.5 py-1 transition ${lang === l ? "bg-green text-white" : "hover:text-green"}`}>
            {l === "en" ? "EN" : "मराठी"}
          </button>
        ))}
      </div>
      <div id="google_translate_element" />
      <Script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="afterInteractive" />
    </>
  );
}
