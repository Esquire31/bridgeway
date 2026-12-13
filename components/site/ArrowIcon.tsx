/* The arrow that sits at the end of every primary button. */
export function ArrowIcon() {
  return (
    <span className="btn__arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}
