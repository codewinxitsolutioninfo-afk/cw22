import { Fragment } from "react";

/** Minimal, safe Markdown subset renderer (## / ### headings, - lists, *em*, **strong**, paragraphs). No raw HTML. */
function inline(text: string, key: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) =>
    p.startsWith("**") ? <strong key={`${key}-${i}`}>{p.slice(2, -2)}</strong> : p.startsWith("*") ? <em key={`${key}-${i}`}>{p.slice(1, -1)}</em> : <Fragment key={`${key}-${i}`}>{p}</Fragment>,
  );
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r/g, "").split(/\n{2,}/);
  return (
    <div className="prose-vh">
      {blocks.map((b, i) => {
        const t = b.trim();
        if (t.startsWith("### ")) return <h3 key={i}>{inline(t.slice(4), `h${i}`)}</h3>;
        if (t.startsWith("## ")) return <h2 key={i}>{inline(t.slice(3), `h${i}`)}</h2>;
        const lines = t.split("\n");
        if (lines.every((l) => /^[-*] /.test(l.trim())))
          return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2), `l${i}${j}`)}</li>)}</ul>;
        return <p key={i}>{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l, `p${i}${j}`)}</Fragment>)}</p>;
      })}
    </div>
  );
}
