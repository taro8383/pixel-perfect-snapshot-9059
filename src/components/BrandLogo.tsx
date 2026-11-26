export function BrandLogo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Montenegro Landing Pad"
    >
      <path
        d="M2.5 25 L9 11 L13 25"
        stroke="#0F2429"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 25 L23 11 L29.5 25"
        stroke="#0F2429"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 25 H29.5"
        stroke="#0F2429"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 25 V19 A2.5 2.5 0 0 1 18.5 19 V25"
        stroke="#B86B4B"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
