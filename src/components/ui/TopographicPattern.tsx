export function TopographicPattern({
  className = "opacity-[0.08]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full text-brand-canvas ${className}`}
      fill="none"
    >
      <path
        d="M-60 90 C 180 20, 320 210, 560 120 C 780 40, 960 220, 1260 110"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-60 155 C 210 75, 360 275, 610 175 C 830 85, 990 275, 1260 175"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-60 230 C 240 140, 390 345, 650 245 C 880 155, 1020 340, 1260 250"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-60 315 C 260 230, 420 420, 690 325 C 930 235, 1060 410, 1260 335"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M-60 405 C 280 320, 460 505, 740 410 C 970 330, 1090 495, 1260 425"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M120 490 C 280 430, 380 540, 540 495 C 720 445, 860 560, 1040 500"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <ellipse
        cx="930"
        cy="170"
        rx="145"
        ry="78"
        transform="rotate(-12 930 170)"
        stroke="currentColor"
        strokeWidth="1"
      />
      <ellipse
        cx="930"
        cy="170"
        rx="95"
        ry="48"
        transform="rotate(-12 930 170)"
        stroke="currentColor"
        strokeWidth="1"
      />
      <ellipse
        cx="230"
        cy="390"
        rx="165"
        ry="86"
        transform="rotate(8 230 390)"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
