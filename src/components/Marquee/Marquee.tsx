import { motion } from "framer-motion";

const PHRASE = "MUSIC MAKES MY HEART GO BABA REEBA";

// Giant outlined text scrolling sideways (seamless loop via two copies).
export default function Marquee() {
  const items = Array.from({ length: 6 });
  return (
    <section className="overflow-hidden border-y border-white/10 bg-black py-5 md:py-7">
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 24 }}
      >
        {items.map((_, i) => (
          <span
            key={i}
            aria-hidden={i !== 0}
            className="px-6 font-display text-4xl font-medium uppercase tracking-wide text-transparent md:text-6xl"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.55)" }}
          >
            {PHRASE}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
