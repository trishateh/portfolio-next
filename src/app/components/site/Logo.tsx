// The T-block. Also in src/app/icon.svg and the app icons.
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
