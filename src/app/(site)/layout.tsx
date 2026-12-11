import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";
import { FloatingActions } from "@/components/site/FloatingActions";
import { IntroSplash } from "@/components/site/IntroSplash";
import { getDepartments, getDoctors, getServices, getSettings } from "@/lib/data";
import { hospitalSchema, websiteSchema } from "@/lib/schema-org";
import { telHref } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, departments, doctors, services] = await Promise.all([getSettings(), getDepartments(), getDoctors(), getServices()]);
  return (
    <>
      <IntroSplash />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header phone={s.phone} tel={telHref(s.phone)} hours={s.openingHours ?? ""} instagram={s.social.instagram} mapLink={s.mapLink} />
      <main id="main">{children}</main>
      <Footer s={s} />
      <FloatingActions s={s} />
      <JsonLd data={[hospitalSchema(s, departments, doctors, services), websiteSchema(s)]} />
    </>
  );
}
