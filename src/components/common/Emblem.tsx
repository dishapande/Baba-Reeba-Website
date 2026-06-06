interface EmblemProps {
  className?: string;
}

// Art-deco emblem that crossfades to the cream "hover" variant on hover.
// Used at every size (navbar, hero, about, footer) for consistency.
export default function Emblem({ className = "h-12 w-auto" }: EmblemProps) {
  return (
    <span className="group/emblem relative inline-block leading-none">
      <img
        src="/assets/emblem.png"
        alt="Ba Ba Reeba emblem"
        draggable={false}
        className={`${className} block transition-opacity duration-300 group-hover/emblem:opacity-0`}
      />
      <img
        src="/assets/emblem-hover.png"
        alt=""
        aria-hidden
        draggable={false}
        className={`${className} absolute left-0 top-0 opacity-0 transition-opacity duration-300 group-hover/emblem:opacity-100`}
      />
    </span>
  );
}
