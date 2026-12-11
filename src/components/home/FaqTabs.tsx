"use client";
import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/types";
import { Val } from "@/components/site/Placeholder";
import { isPlaceholder } from "@/lib/site";

const CATS: { key: Faq["category"]; label: string }[] = [
  { key: "general", label: "General" },
  { key: "orthopedic-care", label: "Orthopedic" },
  { key: "paediatric-neurology", label: "Paediatric Neurology" },
  { key: "rehabilitation", label: "Rehabilitation" },
  { key: "appointments", label: "Appointments" },
];

/**
 * FAQ grouped by category. All answers stay in the HTML (collapsed with CSS) so they match the FAQPage structured data.
 */
export function FaqTabs({ faqs }: { faqs: Faq[] }) {
  const cats = CATS.filter((c) => faqs.some((f) => f.category === c.key));
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  function select(i: number) {
    setActive(i);
    setOpen(null);
  }
  function onKey(e: React.KeyboardEvent, i: number) {
    const n = cats.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="FAQ categories" className="flex flex-wrap gap-2">
        {cats.map((c, i) => (
          <button
            key={c.key}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`${uid}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-p${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green ${i === active ? "bg-navy text-white" : "bg-mist text-navy ring-1 ring-navy/10 hover:ring-green hover:text-green"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {cats.map((c, ci) => (
        <div key={c.key} role="tabpanel" id={`${uid}-p${ci}`} aria-labelledby={`${uid}-t${ci}`} hidden={ci !== active} className="mt-6">
          <ul className="divide-y divide-navy/8 overflow-hidden rounded-[1.5rem] bg-mist/70 ring-1 ring-navy/6">
            {faqs.filter((f) => f.category === c.key).map((f) => {
              const isOpen = open === f.id;
              return (
                <li key={f.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${uid}-a${f.id}`}
                      id={`${uid}-q${f.id}`}
                      onClick={() => setOpen(isOpen ? null : f.id)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-bold text-navy transition hover:text-green focus-visible:bg-white focus-visible:outline-none sm:px-7"
                    >
                      {f.question}
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${isOpen ? "rotate-45 bg-green text-white" : "bg-white text-navy"}`}>
                        <Plus className="h-4 w-4" aria-hidden />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${uid}-a${f.id}`}
                    role="region"
                    aria-labelledby={`${uid}-q${f.id}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="px-6 pb-6 leading-relaxed text-muted sm:px-7">{isPlaceholder(f.answer) ? <Val v={f.answer} /> : f.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
