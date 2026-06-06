import { Instagram } from "lucide-react";
import type { MouseEvent } from "react";
import { Emblem } from "../common";

const NAV = ["Home", "Menu", "Gallery", "Career", "Contact", "Reservation"];
const LEGAL = ["Privacy & Policy", "Terms of Services"];

// ───────────────────────── helpers ─────────────────────────

// WhatsApp glyph (lucide has no brand mark).
function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.05c-.25.7-1.44 1.33-1.98 1.38-.53.05-1.02.24-3.44-.72-2.9-1.14-4.76-4.09-4.9-4.28-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.65.5.25.58.84 2 .91 2.15.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.38-.42.51-.14.14-.28.29-.12.57.16.29.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.44.12.6-.07.17-.19.69-.81.87-1.09.18-.28.36-.23.61-.14.25.09 1.6.75 1.87.89.28.14.46.21.53.32.07.11.07.65-.18 1.35Z" />
    </svg>
  );
}

// ───────────────────────── component ─────────────────────────

export default function Footer() {
  const noop = (e: MouseEvent) => e.preventDefault();

  return (
    <footer className="relative overflow-hidden bg-black py-20 font-sans font-light md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <Emblem className="h-20 w-auto md:h-28" />

        <h2 className="mt-6 font-display text-5xl font-medium tracking-wide text-white sm:text-7xl md:text-8xl lg:text-9xl">
          BA BA REEBA
        </h2>

        <nav className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-4 md:gap-x-16">
          {NAV.map((l) => (
            <a
              key={l}
              href="#"
              onClick={noop}
              className="text-sm uppercase tracking-wider text-white/80 transition-colors hover:text-gold"
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="mt-10 flex gap-4">
          <a
            href="#"
            onClick={noop}
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all hover:border-gold hover:text-gold"
          >
            <Instagram size={18} />
          </a>
          <a
            href="#"
            onClick={noop}
            aria-label="WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all hover:border-whatsapp hover:text-whatsapp"
          >
            <WhatsAppIcon size={18} />
          </a>
        </div>

        <div className="mt-12 h-px w-full max-w-4xl bg-white/10" />

        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-white/45">
          © 2026 Ba Ba Reeba. All rights reserved.
        </p>
        <p className="mt-2 text-xs text-white/45">
          Designed by <span className="text-white/70">PTS</span> · Demo clone,
          not affiliated with the original.
        </p>

        <div className="mt-5 flex gap-8">
          {LEGAL.map((l) => (
            <a
              key={l}
              href="#"
              onClick={noop}
              className="text-xs uppercase tracking-wider text-white/55 transition-colors hover:text-gold"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
