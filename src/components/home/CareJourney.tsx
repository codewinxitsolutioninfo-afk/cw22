"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ClipboardList, MessageCircle, PhoneCall, Repeat, Stethoscope } from "lucide-react";

const STEPS = [
  { icon: PhoneCall, title: "Call or send an enquiry", text: "Call the hospital, or send an appointment enquiry from this website with your concern and preferred time." },
  { icon: MessageCircle, title: "We confirm a time", text: "The front desk calls you back to confirm the date, time and which specialist you will see." },
  { icon: Stethoscope, title: "Consultation", text: "The specialist listens, examines and explains the findings in simple language. Bring earlier reports and X-rays." },
  { icon: ClipboardList, title: "Tests & a plan", text: "If needed, tests such as X-ray or EEG are advised, and treatment options are discussed with you." },
  { icon: Repeat, title: "Follow-up & therapy", text: "Review visits and, where advised, rehabilitation sessions, with guidance to continue at home." },
];

/** A path that draws itself as you scroll, with the five steps of a visit along it. */
export function CareJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const draw = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <div ref={ref} className="relative">
      {/* Desktop: horizontal line that fills as you scroll */}
      <div aria-hidden className="absolute top-7 right-[10%] left-[10%] hidden h-1 rounded-full bg-navy/8 lg:block">
        <motion.div className="h-full origin-left rounded-full bg-gradient-to-r from-green via-teal to-purple" style={{ scaleX: draw }} />
      </div>
      {/* Mobile: vertical line */}
      <div aria-hidden className="absolute top-0 bottom-0 left-7 w-1 rounded-full bg-navy/8 lg:hidden">
        <motion.div className="w-full origin-top rounded-full bg-gradient-to-b from-green via-teal to-purple" style={{ scaleY: draw, height: "100%" }} />
      </div>

      <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
        {STEPS.map(({ icon: I, title, text }, i) => (
          <li key={title} className={`relative flex gap-5 lg:flex-col lg:items-center lg:text-center`}>
            <motion.span
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.08 }}
              className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-navy shadow-[0_14px_30px_-14px_rgba(11,36,66,0.5)] ring-1 ring-navy/8"
            >
              <I className="h-6 w-6" aria-hidden />
              <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-saffron text-[11px] font-extrabold text-white">{i + 1}</span>
            </motion.span>
            <div className="lg:mt-5">
              <h3 className="font-display text-lg font-bold text-navy">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
