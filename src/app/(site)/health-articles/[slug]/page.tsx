import { notFound } from "next/navigation";
import Link from "next/link";
import { Info } from "lucide-react";
import { ArticleHero } from "@/components/heroes/InfoHeroes";
import { ARTICLE_TOPICS } from "@/data/articles";
import { Section } from "@/components/site/Section";
import { CtaBand } from "@/components/site/Cards";
import { JsonLd } from "@/components/site/JsonLd";
import { Markdown } from "@/lib/markdown";
import { getArticle, getArticles, getServices } from "@/lib/data";
import { HOSPITAL_ID, deptId } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export async function generateStaticParams() {
  const list = await getArticles();
  return list.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) return {};
  return pageMetadata(`/health-articles/${a.slug}`, {
    title: a.metaTitle || `${a.title} | Vighnaharta Ortho & Neurocare, Latur`,
    description: a.metaDescription || a.excerpt || a.title,
    image: a.coverUrl,
    type: "article",
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) notFound();
  const all = await getArticles();
  const more = [...all.filter((x) => x.slug !== a.slug && x.topic === a.topic), ...all.filter((x) => x.slug !== a.slug && x.topic !== a.topic && x.departmentSlug === a.departmentSlug)].slice(0, 3);
  const deptServices = (await getServices()).filter((x) => x.departmentSlug === a.departmentSlug && x.verified).slice(0, 6);
  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "Article"],
    headline: a.title,
    description: a.excerpt,
    url: absoluteUrl(`/health-articles/${a.slug}`),
    image: a.coverUrl ? absoluteUrl(a.coverUrl) : undefined,
    datePublished: a.publishedAt ? new Date(a.publishedAt).toISOString() : undefined,
    dateModified: new Date(a.updatedAt).toISOString(),
    author: { "@id": HOSPITAL_ID },
    publisher: { "@id": HOSPITAL_ID },
    reviewedBy: a.reviewedBy ? { "@type": "Person", name: a.reviewedBy } : undefined,
    about: a.department ? { "@id": deptId(a.department.slug) } : undefined,
    inLanguage: "en-IN",
  };
  return (
    <>
      <ArticleHero crumbs={[{ name: "Health Articles", href: "/health-articles" }, { name: a.title, href: `/health-articles/${a.slug}` }]} title={a.title} excerpt={a.excerpt} label={ARTICLE_TOPICS.find((t) => t.key === a.topic)?.label ?? "Health article"} dept={a.departmentSlug} date={new Date(a.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} minutes={Math.max(2, Math.round(a.content.split(/\s+/).length / 200))} />
      <Section>
        <article className="mx-auto max-w-3xl">
          {a.reviewedBy ? (
            <p className="mb-6 text-sm text-muted">Medically reviewed by <strong className="text-navy">{a.reviewedBy}</strong></p>
          ) : (
            <p className="mb-6 flex gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800 ring-1 ring-amber-200"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />Pending medical review by a Vighnaharta Ortho & Neurocare doctor. This article is general information and does not replace a consultation.</p>
          )}
          <Markdown source={a.content} />
          {a.department && (
            <p className="mt-10 rounded-2xl bg-mist p-5">Need advice? Learn about our <Link href={`/${a.department.slug}`} className="font-bold text-teal">{a.department.name}</Link> department or <Link href="/book-appointment" className="font-bold text-teal">request an appointment</Link>.</p>
          )}
        </article>
        {deptServices.length > 0 && (
          <aside className="mx-auto mt-10 max-w-3xl">
            <h2 className="text-lg font-extrabold text-navy">Related services at Vighnaharta Ortho & Neurocare, Latur</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{deptServices.map((x) => <li key={x.slug}><Link href={`/services/${x.slug}`} className="inline-block rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-navy hover:text-green">{x.name}</Link></li>)}</ul>
          </aside>
        )}
        {more.length > 0 && (
          <aside className="mx-auto mt-14 max-w-3xl">
            <h2 className="text-lg font-extrabold text-navy">More articles</h2>
            <ul className="mt-3 space-y-2">{more.map((m) => <li key={m.id}><Link href={`/health-articles/${m.slug}`} className="font-semibold text-teal hover:text-navy">{m.title}</Link></li>)}</ul>
          </aside>
        )}
      </Section>
      <CtaBand title="Talk to a specialist" text="Request an appointment with our orthopedic or paediatric neurology team." />
      <JsonLd data={schema} />
    </>
  );
}
