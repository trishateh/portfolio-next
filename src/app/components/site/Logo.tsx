// The T-block. The browser tab and app icons have it in purple, blue and mint:
// see src/app/icon.svg.
export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      width="30"
      height="20"
      viewBox="0 0 52 34"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <rect width="16" height="16" rx="2" />
      <rect x="18" width="16" height="16" rx="2" />
      <rect x="36" width="16" height="16" rx="2" />
      <rect x="18" y="18" width="16" height="16" rx="2" />
    </svg>
  );
}
