import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import type { ArticleWithDept } from "@/lib/data";
import type { Photo } from "@/data/photos";
import { PhotoFrame } from "./PhotoFrame";
import { DEPT_TONE, SectionIntro, stagger } from "./ui";
import { RailArrows } from "./RailArrows";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

function cover(a: ArticleWithDept): Photo {
  return {
    src: a.coverUrl,
    alt: a.title,
    brief: "Article cover image",
    representative: false,
    spec: "Landscape 16:9 · min 1200×675 px",
    file: `public/images/articles/${a.slug}.webp`,
  };
}

function Meta({ a }: { a: ArticleWithDept }) {
  const t = a.departmentSlug ? DEPT_TONE[a.departmentSlug] : null;
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
      <span className={`rounded-full px-2.5 py-1 ${t ? `${t.soft} ${t.text}` : "bg-mist text-navy"}`}>{t?.label ?? "General health"}</span>
      <span className="inline-flex items-center gap-1 text-muted"><CalendarDays className="h-3.5 w-3.5" aria-hidden /><time dateTime={a.publishedAt}>{fmt(a.publishedAt)}</time></span>
    </p>
  );
}

/** Health articles as a swipeable rail: image and text without card boxes, arrows on desktop. */
export function ArticlesSection({ articles }: { articles: ArticleWithDept[] }) {
  if (!articles.length) return null;
  return (
    <section id="articles" aria-labelledby="articles-heading" className="scroll-mt-28 overflow-hidden bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionIntro id="articles-heading" eyebrow="Health articles" title="Plain-language health guides for patients and parents" />
          <div className="flex items-center gap-4">
            <RailArrows target="articles-rail" />
            <Link href="/health-articles" className="vh-reveal group inline-flex items-center gap-2 font-bold text-navy">
              <span className="border-b-2 border-green/40 pb-0.5 transition group-hover:border-green">All articles</span>
              <ArrowRight className="h-4 w-4 text-green transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      <ul id="articles-rail" style={{ paddingInline: "max(1rem, calc((100vw - 80rem) / 2 + 2rem))", scrollPaddingInline: "max(1rem, calc((100vw - 80rem) / 2 + 2rem))" }} className="vh-stagger mt-12 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none]">
        {articles.map((a, i) => {
          const t = a.departmentSlug ? DEPT_TONE[a.departmentSlug] : DEPT_TONE.rehabilitation;
          return (
            <li key={a.id} style={stagger(i)} className="group relative w-[82vw] shrink-0 snap-start sm:w-[420px]">
              <div className="overflow-hidden rounded-[1.75rem]">
                <PhotoFrame photo={cover(a)} tone={t.photo} sizes="420px" className="aspect-[16/10] w-full" imgClassName="transition duration-700 group-hover:scale-[1.05]" />
              </div>
              <div className="pt-5 pr-4">
                <Meta a={a} />
                <h3 className="mt-3 text-xl leading-snug font-extrabold tracking-[-0.01em] text-navy">
                  <Link href={`/health-articles/${a.slug}`} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px] after:absolute after:inset-0">{a.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{a.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green">Read article <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></span>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-6 max-w-7xl px-4 text-xs leading-relaxed text-muted sm:px-6 lg:px-8">
        Articles share general information for patients and families and are not a substitute for a consultation.
      </p>
    </section>
  );
}
