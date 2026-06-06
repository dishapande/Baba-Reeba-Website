import { useState } from "react";
import { motion } from "framer-motion";

interface Category {
  label: string;
  images: string[];
}

// Real venue photos per category (food / cocktails / interiors).
const CATEGORIES: Category[] = [
  {
    label: "Food",
    images: [
      "/assets/gallery-7.jpg",
      "/assets/gallery-8.jpg",
      "/assets/portfolio-1.png",
      "/assets/gallery-6.jpg",
    ],
  },
  {
    label: "Cocktails",
    images: [
      "/assets/drink-1.jpg",
      "/assets/cocktail-1.png",
      "/assets/cocktail-9.png",
      "/assets/cocktail-3.png",
    ],
  },
  {
    label: "Ambiance",
    images: [
      "/assets/gallery-1.jpg",
      "/assets/gallery-2.jpg",
      "/assets/gallery-3.jpg",
      "/assets/gallery-4.jpg",
    ],
  },
];

const TOP_STRIP = [
  "/assets/gallery-2.jpg",
  "/assets/gallery-4.jpg",
  "/assets/gallery-8.jpg",
  "/assets/portfolio-2.png",
  "/assets/gallery-1.jpg",
];

// ───────────────────────── helpers ─────────────────────────

// Hovered row → horizontal marquee alternating white word-panels and photos.
function RowCarousel({ category }: { category: Category }) {
  return (
    <motion.div
      className="flex h-full w-max items-stretch"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ repeat: Infinity, ease: "linear", duration: 22 }}
    >
      {[0, 1].map((copy) =>
        category.images.map((src, i) => (
          <div key={`${copy}-${i}`} className="flex h-full items-stretch">
            <div className="flex h-full w-56 shrink-0 items-center justify-center bg-white md:w-72">
              <span className="font-bebas text-5xl uppercase tracking-wide text-black md:text-7xl">
                {category.label}
              </span>
            </div>
            <img
              src={src}
              alt=""
              draggable={false}
              className="h-full w-56 shrink-0 object-cover md:w-72"
            />
          </div>
        )),
      )}
    </motion.div>
  );
}

// ───────────────────────── component ─────────────────────────

export default function Categories() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-black text-white">
      {/* Persistent faint top strip */}
      <div className="flex h-28 w-full md:h-36">
        {TOP_STRIP.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            draggable={false}
            className="h-full flex-1 object-cover opacity-60"
          />
        ))}
      </div>

      {/* Category rows */}
      {CATEGORIES.map((c, i) => {
        const isActive = active === i;
        return (
          <div
            key={c.label}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="relative flex h-28 cursor-pointer items-center overflow-hidden border-b border-white/5 md:h-36"
          >
            {isActive ? (
              <RowCarousel category={c} />
            ) : (
              <div className="grid w-full grid-cols-3 items-center px-6 md:px-12">
                <span className="text-left text-xs uppercase tracking-wider text-white/35">
                  {c.label}
                </span>
                <span className="text-center font-bebas text-6xl uppercase tracking-wide text-white/45 md:text-8xl">
                  {c.label}
                </span>
                <span className="text-right text-xs uppercase tracking-wider text-white/35">
                  {c.label}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
