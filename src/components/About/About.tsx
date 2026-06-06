import { motion } from "framer-motion";
import { Emblem, Reveal } from "../common";
import { EASE } from "../../config/animations";

// ───────────────────────── helpers ─────────────────────────

// A small tilted "polaroid" photo.
function Polaroid({
  src,
  rotate,
  className = "",
}: {
  src: string;
  rotate: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: rotate * 1.6 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: EASE.out }}
      className={`absolute w-36 overflow-hidden rounded-sm bg-neutral-900 p-1.5 shadow-2xl md:w-44 ${className}`}
    >
      <img src={src} alt="" className="h-40 w-full object-cover md:h-52" />
    </motion.div>
  );
}

// ───────────────────────── component ─────────────────────────

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* Left polaroid stack */}
      <div className="pointer-events-none absolute left-0 top-1/2 hidden h-full w-1/4 -translate-y-1/2 md:block">
        <Polaroid
          src="/assets/about-left.png"
          rotate={-8}
          className="left-6 top-10"
        />
        <Polaroid
          src="/assets/gallery-1.jpg"
          rotate={6}
          className="left-24 top-40"
        />
      </div>

      {/* Right polaroid stack */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden h-full w-1/4 -translate-y-1/2 md:block">
        <Polaroid
          src="/assets/about-right.png"
          rotate={8}
          className="right-6 top-10"
        />
        <Polaroid
          src="/assets/gallery-2.jpg"
          rotate={-6}
          className="right-24 top-40"
        />
      </div>

      {/* Centre column */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <Reveal>
          <Emblem className="mb-7 h-16 w-auto" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl font-medium tracking-wide text-white md:text-5xl">
            BA BA REEBA
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 font-display text-xl italic text-white/85 md:text-2xl">
            isn&apos;t just a bar, it&apos;s a vault for those
            <br className="hidden md:block" /> who live with intention.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-lg text-sm leading-relaxed text-white/55 md:text-base">
            Every pour, every playlist, every piece of worn-in furniture is
            chosen with care. We&apos;re not about the noise or the rush —
            we&apos;re about presence. The kind that lingers in a well-crafted
            drink, a meaningful pause, or a late-night conversation that stays
            with you.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="mt-9 inline-block rounded-sm border border-gold/70 px-8 py-3 text-xs uppercase tracking-[0.25em] text-gold transition-all duration-300 hover:bg-gold hover:text-black"
          >
            Curious about us?
          </a>
        </Reveal>
      </div>
    </section>
  );
}
