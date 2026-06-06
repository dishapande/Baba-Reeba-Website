import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COCKTAILS } from "../../data/cocktails";
import { PARALLAX } from "../../config/animations";

gsap.registerPlugin(ScrollTrigger);

// Pinned section: vertical scroll drives the cocktails horizontally.
export default function SignatureCrafts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: PARALLAX.ease,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: PARALLAX.scrub,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="noise-overlay relative h-screen overflow-hidden bg-wine text-white"
    >
      {/* Heading */}
      <div className="absolute left-0 right-0 top-0 z-10 pt-16 text-center md:pt-20">
        <h2 className="font-bebas text-5xl tracking-wide text-white md:text-7xl">
          Signature Crafts
        </h2>
        <p className="mt-2 text-xs text-white/55 md:text-sm">
          Each pour tells a story. Discover our handcrafted cocktail selection.
        </p>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex h-full w-max items-center gap-10 px-[12vw] md:gap-20"
      >
        {COCKTAILS.map((c) => (
          <div
            key={c.name}
            className="flex w-[68vw] shrink-0 flex-col items-center text-center sm:w-[42vw] md:w-[26vw]"
          >
            <img
              src={c.image}
              alt={c.name}
              draggable={false}
              className="aspect-square w-full max-w-[340px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            />
            <h3 className="mt-5 font-bebas text-2xl tracking-wider text-white md:text-3xl">
              {c.name}
            </h3>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/55">
              {c.description}
            </p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-10 left-1/2 z-10 h-px w-40 -translate-x-1/2 bg-white/20">
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gold"
        />
      </div>
    </section>
  );
}
