import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface Pos {
  src: string;
  top: string;
  left: string;
  w: string;
}

// Photos arranged around the screen edges, leaving the centre clear for text.
const TILES: Pos[] = [
  {
    src: "/assets/gallery-1.jpg",
    top: "6%",
    left: "8%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/gallery-2.jpg",
    top: "4%",
    left: "28%",
    w: "clamp(90px,12vw,190px)",
  },
  {
    src: "/assets/gallery-3.jpg",
    top: "5%",
    left: "50%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/gallery-4.jpg",
    top: "4%",
    left: "72%",
    w: "clamp(90px,12vw,190px)",
  },
  {
    src: "/assets/gallery-5.jpg",
    top: "7%",
    left: "92%",
    w: "clamp(80px,10vw,160px)",
  },
  {
    src: "/assets/gallery-6.jpg",
    top: "34%",
    left: "6%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/portfolio-1.png",
    top: "60%",
    left: "5%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/portfolio-2.png",
    top: "34%",
    left: "94%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/portfolio-3.png",
    top: "60%",
    left: "95%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/gallery-7.jpg",
    top: "92%",
    left: "10%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/gallery-8.jpg",
    top: "94%",
    left: "30%",
    w: "clamp(90px,12vw,190px)",
  },
  {
    src: "/assets/gallery-9.jpg",
    top: "93%",
    left: "50%",
    w: "clamp(90px,11vw,180px)",
  },
  {
    src: "/assets/portfolio-4.png",
    top: "94%",
    left: "70%",
    w: "clamp(90px,12vw,190px)",
  },
  {
    src: "/assets/portfolio-5.png",
    top: "92%",
    left: "90%",
    w: "clamp(80px,10vw,160px)",
  },
];

const DOTS = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return { x: 50 + 42 * Math.cos(a), y: 50 + 42 * Math.sin(a) };
});

// ───────────────────────── helpers ─────────────────────────

// One collage photo that fades + scales in over its slice of the scroll.
function Tile({
  tile,
  index,
  count,
  progress,
}: {
  tile: Pos;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const seg = 0.6 / count;
  const start = index * seg;
  const opacity = useTransform(progress, [start, start + 0.1], [0, 0.95]);
  const scale = useTransform(progress, [start, start + 0.18], [0.55, 1]);
  return (
    <motion.img
      src={tile.src}
      alt=""
      draggable={false}
      style={{
        opacity,
        scale,
        top: tile.top,
        left: tile.left,
        width: tile.w,
        aspectRatio: "3 / 4",
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md object-cover shadow-2xl"
    />
  );
}

// ───────────────────────── component ─────────────────────────

export default function OrbitGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const textOpacity = useTransform(scrollYProgress, [0.32, 0.46], [0, 1]);
  const ringOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);

  return (
    <section ref={ref} className="relative h-[220vh] bg-black">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* Edge collage */}
        {TILES.map((t, i) => (
          <Tile
            key={t.src}
            tile={t}
            index={i}
            count={TILES.length}
            progress={scrollYProgress}
          />
        ))}

        {/* Faint centre ring of dots */}
        <motion.div
          style={{ opacity: ringOpacity }}
          className="pointer-events-none absolute h-[58vmin] w-[58vmin]"
          aria-hidden
        >
          <motion.svg
            viewBox="0 0 100 100"
            className="h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, ease: "linear", duration: 60 }}
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              className="fill-none stroke-white/10"
              strokeWidth="0.15"
            />
            {DOTS.map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r="0.45"
                className="fill-white/40"
              />
            ))}
          </motion.svg>
        </motion.div>

        {/* Centre text */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="relative z-10 px-6 text-center"
        >
          <p className="font-display text-2xl text-white md:text-4xl">
            Good music. Great crowd. Perfect vibes.
          </p>
          <p className="mt-2 font-display text-2xl text-white/85 md:text-4xl">
            Just a glimpse of what awaits you inside
          </p>
        </motion.div>
      </div>
    </section>
  );
}
