"use client";
import { motion, useScroll, useSpring } from "framer-motion";

/** Thin bar under the header that fills as the article is read. */
export function ReadingProgress({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX: x }} className={`fixed inset-x-0 top-0 z-[70] h-1 origin-left ${className}`} />;
}
