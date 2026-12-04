// Baharat mark: an eight-point star from two rotated squares with a seed centre,
// echoing star anise and market geometry. Solid colour, works at favicon size.
export function Logo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="Baharat logo">
      <g fill="currentColor">
        <rect x="17" y="17" width="30" height="30" rx="2" />
        <rect x="17" y="17" width="30" height="30" rx="2" transform="rotate(45 32 32)" />
      </g>
      <circle cx="32" cy="32" r="7" className="fill-background" />
      <circle cx="32" cy="32" r="3.2" fill="currentColor" />
    </svg>
  );
}
