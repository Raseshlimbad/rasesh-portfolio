export function Arrow({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        d={up ? 'M10 17V3M4 9l6-6 6 6' : 'M3 10h14M11 4l6 6-6 6'}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
