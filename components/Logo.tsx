export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="18" width="10" height="24" rx="1" fill="hsl(var(--primary))" />
      <rect x="20" y="8" width="10" height="34" rx="1" fill="hsl(var(--primary))" />
      <rect x="34" y="22" width="8" height="20" rx="1" fill="hsl(var(--primary))" />
      <rect x="9" y="22" width="2" height="2" fill="white" />
      <rect x="13" y="22" width="2" height="2" fill="white" />
      <rect x="9" y="27" width="2" height="2" fill="white" />
      <rect x="13" y="27" width="2" height="2" fill="white" />
      <rect x="23" y="13" width="2" height="2" fill="white" />
      <rect x="27" y="13" width="2" height="2" fill="white" />
      <rect x="23" y="18" width="2" height="2" fill="white" />
      <rect x="27" y="18" width="2" height="2" fill="white" />
      <rect x="23" y="23" width="2" height="2" fill="white" />
      <rect x="27" y="23" width="2" height="2" fill="white" />
      <rect x="37" y="27" width="2" height="2" fill="white" />
      <rect x="37" y="32" width="2" height="2" fill="white" />
    </svg>
  )
}
