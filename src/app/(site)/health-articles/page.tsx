import Link from "next/link";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { ArticlesHero } from "@/components/heroes/InfoHeroes";
import { Section } from "@/components/site/Section";
import { deptTone } from "@/components/site/Cards";
import { JsonLd } from "@/components/site/JsonLd";
import { ARTICLE_TOPICS } from "@/data/articles";
import { getArticles } from "@/lib/data";
import { medicalWebPageSchema } from "@/lib/schema-org";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export async function generateMetadata() {
  return pageMetadata("/health-articles");
}

export default async function ArticlesPage() {
  const articles = await getArticles();
  const topics = ARTICLE_TOPICS.map((t) => ({ ...t, items: articles.filter((a) => a.topic === t.key) }));
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Health articles – Vighnaharta Ortho & Neurocare, Latur",
    itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/health-articles/${a.slug}`), name: a.title })),
  };
  return (
    <>
      <ArticlesHero crumbs={[{ name: "Health Articles", href: "/health-articles" }]} topics={topics.map((t) => ({ key: t.key, label: t.label, count: t.items.length }))} latest={articles.slice(0, 3).map((a) => ({ slug: a.slug, title: a.title, label: ARTICLE_TOPICS.find((t) => t.key === a.topic)?.label ?? "Health", dept: a.departmentSlug }))} />
      <Section>
        <nav aria-label="Article topics" className="mb-12">
          <ul className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <li key={t.key}>
                <a href={`#${t.key}`} className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-bold text-navy ring-1 ring-slate-200 hover:text-green hover:ring-green">
                  {t.label} <span className="rounded-full bg-white px-1.5 text-xs text-muted">{t.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-16">
          {topics.map((t) => (
            <section key={t.key} id={t.key} aria-labelledby={`${t.key}-h`} className="scroll-mt-32">
              <h2 id={`${t.key}-h`} className="text-2xl font-extrabold text-navy sm:text-3xl">{t.label}</h2>
              <p className="mt-2 text-muted">{t.intro}</p>
              {t.items.length ? (
                <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {t.items.map((a) => {
                    const tone = deptTone(a.department?.slug);
                    return (
                      <li key={a.id}>
                        <Link href={`/health-articles/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg">
                          <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden ${tone.bg}`}>
                            {a.coverUrl ? <Image src={a.coverUrl} alt={a.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" /> : <BookOpen className={`h-10 w-10 ${tone.text}`} aria-hidden />}
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            {a.department && <p className={`text-xs font-bold tracking-wider uppercase ${tone.text}`}>{a.department.shortName}</p>}
                            <h3 className="mt-2 text-lg font-extrabold text-navy group-hover:text-green">{a.title}</h3>
                            {a.excerpt && <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{a.excerpt}</p>}
                            <span className="mt-4 text-sm font-bold text-green">Read article →</span>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-6 rounded-2xl border-2 border-dashed border-slate-200 p-6 text-sm text-muted">Articles on this topic are being prepared.</p>
              )}
            </section>
          ))}
        </div>
      </Section>
      <JsonLd data={[medicalWebPageSchema("/health-articles", "Health Articles – Vighnaharta Ortho & Neurocare, Latur", "Patient education on orthopedic health, joint health, childhood neurological conditions, epilepsy, child development and rehabilitation."), itemList]} />
    </>
  );
}
