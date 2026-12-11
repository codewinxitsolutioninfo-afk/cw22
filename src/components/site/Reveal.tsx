/**
 * Scroll-reveal with pure CSS (scroll-driven animations). Content is always visible
 * without JavaScript and in browsers without support, so nothing is hidden from users or crawlers.
 */
export function Reveal({ children, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <div className={`vh-reveal ${className ?? ""}`}>{children}</div>;
}
