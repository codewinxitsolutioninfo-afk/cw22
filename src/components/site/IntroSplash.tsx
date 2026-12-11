import Image from "next/image";

/**
 * Opening animation, shown once per browser session: a 3D knee and a 3D brain come together, an EEG-style
 * line draws between them, the name appears, then the curtain lifts. Pure CSS, so it never blocks the page:
 * it hides itself after ~2.9 s, is skipped on later page loads in the same session, and is shortened for
 * people who prefer reduced motion.
 */
const SKIP = `try{if(sessionStorage.getItem("vh-intro")){document.documentElement.classList.add("vh-intro-seen")}else{sessionStorage.setItem("vh-intro","1")}}catch(e){}`;

export function IntroSplash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <div className="vh-intro" aria-hidden="true">
        <div className="vh-intro-glow" />
        <div className="relative flex flex-col items-center">
          <div className="flex items-center gap-2 sm:gap-6">
            <div className="vh-intro-l relative h-40 w-20 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] sm:h-64 sm:w-28">
              <Image src="/images/3d/knee.webp" alt="" fill sizes="180px" priority className="object-contain" />
            </div>
            <span className="vh-intro-plus font-display text-3xl font-light text-white/40">+</span>
            <div className="vh-intro-r relative h-36 w-40 sm:h-56 sm:w-64">
              <Image src="/images/3d/brain-side.webp" alt="" fill sizes="260px" priority className="object-contain" />
            </div>
          </div>
          <svg viewBox="0 0 600 60" className="vh-intro-ecg mt-2 h-10 w-[300px] sm:w-[520px]" fill="none">
            <defs><linearGradient id="vh-ig" x1="0" x2="1"><stop offset="0" stopColor="#7ee08f" /><stop offset=".5" stopColor="#f08a1c" /><stop offset="1" stopColor="#ff5c7a" /></linearGradient></defs>
            <path d="M0 30 H170 l12 -6 10 6 H230 l10 -26 12 52 10 -40 8 14 H330 c10 0 14 -14 24 -14 s14 14 24 14 H420 l8 -10 8 18 8 -8 H600" stroke="url(#vh-ig)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="vh-intro-name mt-5 font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">Vighnaharta</p>
          <p className="vh-intro-sub mt-2 bg-gradient-to-r from-[#7ee08f] via-[#f08a1c] to-[#c49bff] bg-clip-text font-display text-sm font-extrabold tracking-[0.32em] text-transparent uppercase sm:text-base">Ortho &amp; Neurocare</p>
          <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10"><div className="vh-intro-bar h-full w-full origin-left bg-gradient-to-r from-[#7ee08f] via-[#f08a1c] to-[#c49bff]" /></div>
        </div>
      </div>
    </>
  );
}
