"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { BrandMark } from "@/components/site/BrandLogos";

const ACCENTS = ["#299447", "#6d32a8", "#13a6a0", "#f08a1c", "#d1347f", "#0b2442"];

/**
 * "About the hospital" as a sideways ride: on desktop the page scrolls down while the points slide
 * across. On phones (or with reduced motion) it becomes a swipeable row.
 */
export function WhyHorizontal({ title, intro, items }: { title: React.ReactNode; intro: string; items: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const x = useTransform(smooth, [0.05, 0.95], ["0vw", `-${Math.max(0, 36 + items.length * 30 + 10 - 100)}vw`]);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  const introBlock = (hid: string) => (
    <div className="flex w-[82vw] shrink-0 flex-col justify-center pr-10 sm:w-[60vw] lg:w-[36vw]">
      <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-saffron uppercase"><span aria-hidden className="h-px w-8 bg-saffron" />About the hospital</p>
      <h2 id={hid} className="mt-4 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-navy sm:text-5xl lg:text-6xl">{title}</h2>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{intro}</p>
      <div className="mt-8 flex items-center gap-4">
        <BrandMark brand="ortho" sizes="72px" className="h-16 w-16" />
        <span aria-hidden className="text-2xl font-light text-navy/30">+</span>
        <BrandMark brand="neuro" sizes="72px" className="h-14 w-[70px]" />
      </div>
      <p className="mt-8 hidden text-sm font-semibold text-navy/50 lg:block">Keep scrolling →</p>
    </div>
  );

  const Points = items.map((w, i) => (
    <div key={w.title} className="relative flex w-[78vw] shrink-0 snap-start flex-col justify-start border-l border-navy/10 px-8 sm:w-[46vw] lg:w-[30vw] lg:px-12">
      <span className="font-display text-[6rem] leading-none font-extrabold tracking-tighter sm:text-[8rem]" style={{ WebkitTextStroke: `2px ${ACCENTS[i % ACCENTS.length]}`, color: "transparent", opacity: 0.55 }} aria-hidden>
        {String(i + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{w.title}</h3>
      <span aria-hidden className="mt-4 block h-1 w-14 rounded-full" style={{ background: ACCENTS[i % ACCENTS.length] }} />
      <p className="mt-5 text-lg leading-relaxed text-muted">{w.text}</p>
    </div>
  ));

  if (reduce) {
    return (
      <section aria-labelledby="why-heading" className="bg-white py-24">
        <div className="flex snap-x snap-mandatory overflow-x-auto px-4 pb-6 sm:px-8">{introBlock("why-heading")}{Points}</div>
      </section>
    );
  }

  return (
    <section aria-labelledby="why-heading why-heading-m" className="bg-white">
      {/* phones: swipe */}
      <div className="py-20 lg:hidden">
        <div className="flex snap-x snap-mandatory overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:px-8">{introBlock("why-heading-m")}{Points}</div>
      </div>
      {/* desktop: scroll-driven slide */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${100 + items.length * 45}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-24">
          <motion.div style={{ x, paddingLeft: "max(2rem, calc((100vw - 80rem) / 2 + 2rem))" }} className="flex">
            {introBlock("why-heading")}{Points}
          </motion.div>
          <div className="mx-auto mt-10 h-1 w-full max-w-7xl overflow-hidden rounded-full bg-navy/8 px-0">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left rounded-full bg-gradient-to-r from-green via-saffron to-purple" />
          </div>
        </div>
      </div>
    </section>
  );
}
