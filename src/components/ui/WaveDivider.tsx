/** Curved edge between sections. `color` sets the fill (use a text-* colour class). */
export function WaveDivider({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`block h-8 w-full sm:h-12 lg:h-16 ${flip ? "rotate-180" : ""} ${className}`}
      fill="currentColor"
    >
      <path d="M0 80V44C180 8 360 4 560 30c200 26 380 40 560 18 130-16 230-30 320-48v80z" />
    </svg>
  );
}
