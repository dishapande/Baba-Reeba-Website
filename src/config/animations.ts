/**
 * ────────────────────────────────────────────────────────────────────────
 *  ANIMATION SOURCE OF TRUTH
 * ────────────────────────────────────────────────────────────────────────
 *  Every animation in the app reads its timing/easing/distance from here.
 *  To match the original site's feel, tweak the numbers in THIS file only —
 *  components do not hardcode durations or easings anywhere else.
 *
 *  - `duration`  : seconds
 *  - `delay`     : seconds
 *  - `ease`      : Framer Motion easing (tuple = cubic-bezier) / GSAP string
 *  - `distance`  : px the element travels into place
 * ────────────────────────────────────────────────────────────────────────
 */

/** A cubic-bezier easing tuple, as Framer Motion expects it. */
export type Bezier = [number, number, number, number];

// Smooth-scroll (Lenis) — the inertia "feel" of the whole page.
export const LENIS = {
  duration: 1.15, // higher = slower, more glide
  // easing: exponential ease-out (gives that weighty, premium settle)
  easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  wheelMultiplier: 1.0,
  touchMultiplier: 1.5,
};

// Shared easings (Framer Motion cubic-beziers).
export const EASE: Record<"out" | "inOut" | "soft", Bezier> = {
  out: [0.22, 1, 0.36, 1], // expo-out — the default reveal feel
  inOut: [0.65, 0, 0.35, 1],
  soft: [0.25, 0.46, 0.45, 0.94],
};

// Generic scroll-reveal used by most sections (Framer Motion `whileInView`).
export const REVEAL = {
  duration: 0.9,
  ease: EASE.out,
  distance: 48, // travels up from +48px
  // stagger between children when a container reveals a list
  stagger: 0.12,
  // viewport trigger: how much must be visible before it fires
  viewportAmount: 0.25,
  once: true,
};

// Hero entrance (runs on load, not on scroll).
export const HERO = {
  overlayFade: { duration: 1.4, ease: EASE.out },
  titleRise: { duration: 1.2, delay: 0.2, ease: EASE.out, distance: 60 },
  subtitleRise: { duration: 1.0, delay: 0.55, ease: EASE.out, distance: 30 },
  ctaRise: { duration: 0.8, delay: 0.9, ease: EASE.out, distance: 20 },
  kenBurns: { duration: 12, ease: "linear" as const }, // slow background zoom
};

// Navbar show/hide + background transition on scroll.
export const NAV = {
  bgTransition: { duration: 0.4, ease: EASE.soft },
  linkHover: { duration: 0.25, ease: EASE.soft },
  // px scrolled before the navbar switches to its solid background
  solidAfter: 60,
};

// GSAP scroll-triggered parallax (e.g. About images drifting on scroll).
export const PARALLAX = {
  ease: "none" as const,
  // how far (px) the layer moves across its scroll range
  amount: 80,
  // ScrollTrigger scrub smoothing (seconds). true = instant follow.
  scrub: 1,
};

// Stat counter (Years of Experience) ramp.
export const COUNTER = {
  duration: 2.0,
  ease: "power2.out",
};
