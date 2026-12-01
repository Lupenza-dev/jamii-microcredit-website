import { cn } from "@/lib/utils";

/**
 * Jamii Microcredit logo mark, redrawn as SVG from the brand artwork so it
 * stays crisp and adapts to light/dark themes (colours come from CSS tokens).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-10 shrink-0", className)}>
      <defs>
        <clipPath id="jamii-mark-clip">
          <circle cx="32" cy="32" r="27" />
        </clipPath>
      </defs>
      {/* outer ring */}
      <circle cx="32" cy="32" r="28.5" fill="none" stroke="currentColor" strokeWidth="5" className="text-primary" />
      {/* gold arc */}
      <path
        d="M12.5 40 A21 21 0 0 1 46 15.5"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-gold"
      />
      {/* rising arrow */}
      <path
        d="M11 41 L25 27.5 L32 33.5 L48 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      />
      <path d="M41.5 13.5 L55 9 L51 22.5 Z" fill="currentColor" className="text-primary" />
      {/* community */}
      <g clipPath="url(#jamii-mark-clip)" fill="currentColor" className="text-primary">
        {[19, 27.5, 36, 44.5].map((x) => (
          <g key={x}>
            <circle cx={x} cy="38.5" r="3.4" />
            <rect x={x - 3.6} y="43.5" width="7.2" height="20" rx="3.2" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-extrabold tracking-wide text-primary">JAMII</span>{" "}
        <span className="font-heading text-[0.66rem] font-bold tracking-[0.18em] text-gold-text">MICROCREDIT</span>
      </span>
    </span>
  );
}
