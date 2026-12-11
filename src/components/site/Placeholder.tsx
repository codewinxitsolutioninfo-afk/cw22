import { isPlaceholder } from "@/lib/site";

/** Renders a value; placeholders (empty or "[...]") are visibly flagged for the hospital to replace. */
export function Val({ v, fallback, className }: { v?: string | null; fallback?: string; className?: string }) {
  if (isPlaceholder(v)) {
    const text = v?.trim() || fallback || "[To be provided]";
    return (
      <span className={`rounded bg-amber-50 px-1 text-amber-800 ring-1 ring-amber-200 ring-inset ${className ?? ""}`} title="Placeholder: to be supplied by the hospital">
        {text}
      </span>
    );
  }
  return <span className={className}>{v}</span>;
}

export function Unconfirmed({ label = "To be confirmed" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200 ring-inset">
      {label}
    </span>
  );
}
