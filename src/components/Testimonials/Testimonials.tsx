import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface Quote {
  text: string;
  author: string;
  image: string;
}

// Placeholder testimonials styled to match (not the venue's real quotes).
const QUOTES: Quote[] = [
  {
    text: "From the first sip to the last song, every detail feels considered. A night here lingers long after you leave.",
    author: "Aarav & Meera",
    image: "/assets/gallery-4.jpg",
  },
  {
    text: "The crowd, the craft, the calm in the chaos — it's rare to find a room that gets the balance this right.",
    author: "Sana K.",
    image: "/assets/gallery-6.jpg",
  },
  {
    text: "You don't just visit Ba Ba Reeba, you settle into it. Easily the best evening we've had in Pune.",
    author: "Dev & Friends",
    image: "/assets/gallery-8.jpg",
  },
];

// ───────────────────────── helpers ─────────────────────────

// One testimonial that fades in/out over its slice of the scroll.
function Slide({
  quote,
  index,
  count,
  progress,
}: {
  quote: Quote;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const seg = 1 / count;
  const start = index * seg;
  const opacity = useTransform(
    progress,
    [start - seg * 0.4, start, start + seg * 0.6, start + seg],
    [0, 1, 1, 0],
  );
  const y = useTransform(progress, [start - seg, start + seg], [40, -40]);

  return (
    <motion.figure
      style={{ opacity, y }}
      className="absolute inset-0 mx-auto flex max-w-3xl flex-col items-center justify-center px-6 text-center"
    >
      <div className="mb-7 h-44 w-64 overflow-hidden rounded-md md:h-56 md:w-80">
        <img src={quote.image} alt="" className="h-full w-full object-cover" />
      </div>
      <blockquote className="font-display text-xl italic leading-relaxed text-white/90 md:text-2xl">
        “{quote.text}”
      </blockquote>
      <figcaption className="mt-5 text-xs uppercase tracking-[0.25em] text-gold">
        {quote.author}
      </figcaption>
    </motion.figure>
  );
}

// ───────────────────────── component ─────────────────────────

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <h2 className="absolute left-0 right-0 top-16 text-center font-display text-4xl text-white/90 md:top-24 md:text-6xl">
          What They Say
        </h2>
        <div className="relative h-[60vh] w-full">
          {QUOTES.map((q, i) => (
            <Slide
              key={q.author}
              quote={q}
              index={i}
              count={QUOTES.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
