import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Emblem } from "../common";
import { EASE } from "../../config/animations";

const LINKS = ["Home", "Menu", "Reservation", "Gallery", "Career", "Contact"];

// ───────────────────────── helpers ─────────────────────────

// 2x2 dot grid icon (collapsed state).
function DotIcon() {
  const dot = "block h-[7px] w-[7px] bg-white";
  return (
    <span className="grid grid-cols-2 gap-[5px]">
      <span className={dot} />
      <span className={dot} />
      <span className={dot} />
      <span className={dot} />
    </span>
  );
}

// Nav link with an underline that grows from the centre outward on hover.
function NavLink({
  label,
  onClick,
  className = "",
}: {
  label: string;
  onClick: (e: MouseEvent) => void;
  className?: string;
}) {
  return (
    <a href="#" onClick={onClick} className={`group relative ${className}`}>
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-full origin-center scale-x-0 bg-white/90 transition-transform duration-300 group-hover:scale-x-100" />
    </a>
  );
}

// ───────────────────────── component ─────────────────────────

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const noop = (e: MouseEvent) => e.preventDefault();
  const close = () => setOpen(false);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-6 py-6 font-sans font-light md:px-12">
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between">
          {/* Emblem — hidden on mobile while the overlay is open */}
          <a
            href="#home"
            onClick={noop}
            className={`z-10 shrink-0 ${open ? "hidden md:block" : "block"}`}
          >
            <Emblem className="h-11 w-auto md:h-12" />
          </a>

          {/* Desktop: centred nav, revealed on open */}
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE.soft }}
                className="absolute inset-x-0 hidden items-center justify-center gap-8 md:flex lg:gap-10"
              >
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <NavLink
                      label={l}
                      onClick={noop}
                      className="text-sm uppercase tracking-wider text-white/90"
                    />
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          {/* Toggle */}
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="z-10 shrink-0 p-1"
          >
            {open ? <X className="text-white md:hidden" size={26} /> : null}
            <span className={open ? "hidden md:block" : "block"}>
              <DotIcon />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile: full-screen dark overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE.soft }}
            className="fixed inset-0 z-40 flex flex-col items-center bg-[#0a0a0a]/95 pt-24 backdrop-blur-md md:hidden"
          >
            <Emblem className="mb-12 h-12 w-auto" />
            <ul className="flex flex-col items-center gap-7">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                >
                  <NavLink
                    label={l}
                    onClick={(e) => {
                      noop(e);
                      close();
                    }}
                    className="text-2xl uppercase tracking-[0.2em] text-white/85"
                  />
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
