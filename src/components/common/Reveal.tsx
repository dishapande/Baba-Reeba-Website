import { motion, type HTMLMotionProps } from "framer-motion";
import { REVEAL } from "../../config/animations";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  distance?: number;
}

// Scroll-reveal wrapper; timing lives centrally in config/animations.ts (REVEAL).
export default function Reveal({
  children,
  delay = 0,
  distance = REVEAL.distance,
  className = "",
  ...rest
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: REVEAL.once, amount: REVEAL.viewportAmount }}
      transition={{ duration: REVEAL.duration, ease: REVEAL.ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
