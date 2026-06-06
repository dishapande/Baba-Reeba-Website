import { useState } from "react";
import { motion } from "framer-motion";
import { Emblem } from "../common";
import { HERO } from "../../config/animations";

// ───────────────────────── helpers ─────────────────────────

// Slowly-rotating "scroll • discover" circular badge.
function ScrollBadge() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
      className="relative h-24 w-24 text-white/60"
      aria-hidden
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <path
            id="circlePath"
            d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
            fill="none"
          />
        </defs>
        <text className="fill-current text-[8.5px] uppercase tracking-[0.25em]">
          <textPath href="#circlePath">
            scroll • discover • scroll • explore •
          </textPath>
        </text>
      </svg>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-base text-gold">
        ↓
      </span>
    </motion.div>
  );
}

// Dark circular "TAP" sound toggle (visual only).
function TapButton() {
  const [on, setOn] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        setOn((v) => !v);
      }}
      aria-label="Toggle sound"
      className="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-sm transition-colors hover:border-gold"
    >
      <span
        className={`font-display text-sm uppercase tracking-[0.35em] transition-colors ${
          on ? "text-gold" : "text-white/75"
        }`}
      >
        Tap
      </span>
    </button>
  );
}

// ───────────────────────── component ─────────────────────────

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[640px] w-full flex-col items-center justify-center overflow-hidden bg-black"
    >
      {/* Looping background video (poster falls back to the still) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/assets/hero-bg.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
      </video>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={HERO.overlayFade}
        className="absolute inset-0 bg-black/55"
      />

      {/* Centre content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: HERO.titleRise.ease }}
        >
          <Emblem className="mb-6 h-20 w-auto md:h-24" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: HERO.titleRise.distance }}
          animate={{ opacity: 1, y: 0 }}
          transition={HERO.titleRise}
          className="font-display text-6xl font-medium leading-none tracking-wide text-white sm:text-7xl md:text-8xl lg:text-[8.5rem]"
        >
          BA BA REEBA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: HERO.subtitleRise.distance }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...HERO.subtitleRise, delay: HERO.subtitleRise.delay }}
          className="mt-8 text-xs uppercase tracking-[0.3em] text-white/75 md:text-sm"
        >
          This is food that moves you
          <br />
          to taste, to tap, to tune in
        </motion.p>
      </div>

      {/* Corner controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-6 z-10 md:left-12"
      >
        <TapButton />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 right-6 z-10 md:right-12"
      >
        <ScrollBadge />
      </motion.div>
    </section>
  );
}
