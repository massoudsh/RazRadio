export function Logo({ size = 43 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="94" height="94" rx="24" fill="#d5fa68" />
      <path
        d="M26 57V45a22 22 0 0 1 44 0v12M34 59V46a14 14 0 0 1 28 0v13M42 61V47a6 6 0 0 1 12 0v14"
        fill="none"
        stroke="#201a39"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="48" cy="69" r="3" fill="#201a39" />
    </svg>
  );
}
