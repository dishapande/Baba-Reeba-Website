import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LENIS } from "../config/animations";

gsap.registerPlugin(ScrollTrigger);

/**
 * Initialises Lenis smooth scrolling and wires it to GSAP's ScrollTrigger so
 * scroll-driven animations and the inertia scroll stay in sync.
 * Timings come from src/config/animations.ts (LENIS).
 */
export default function useSmoothScroll(): void {
  useEffect(() => {
    const lenis = new Lenis({
      duration: LENIS.duration,
      easing: LENIS.easing,
      wheelMultiplier: LENIS.wheelMultiplier,
      touchMultiplier: LENIS.touchMultiplier,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}
