export function JsonLd({ data }: { data: unknown }) {
  if (!data || (Array.isArray(data) && data.length === 0)) return null;
  const json = JSON.stringify(data, (_k, v) => (v === null || v === "" ? undefined : v)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
