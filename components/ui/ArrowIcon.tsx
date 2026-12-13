/* The arrow at the end of every primary button (and, with std-card__arrow, on the standard cards). */
export function ArrowIcon({ className = "btn__arrow" }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}
