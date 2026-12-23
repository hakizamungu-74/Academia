export default function Crest({ size = 96, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-label="Academia crest"
    >
      {/* outer ring */}
      <circle cx="60" cy="60" r="55" stroke="#c9a96b" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="60" cy="60" r="49" stroke="#c9a96b" strokeOpacity="0.18" strokeWidth="0.6" />
      {/* rotated square — the institution */}
      <rect
        x="26"
        y="26"
        width="68"
        height="68"
        transform="rotate(45 60 60)"
        stroke="#c9a96b"
        strokeOpacity="0.28"
        strokeWidth="0.8"
      />
      {/* the A */}
      <path
        d="M60 30 L86 88 H74.5 L60 50 L45.5 88 H34 Z"
        stroke="#e2cd9a"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="rgba(201,169,107,0.06)"
      />
      <path d="M50 70 H70" stroke="#e2cd9a" strokeWidth="1.4" strokeLinecap="round" />
      {/* orbiting electron */}
      <ellipse cx="60" cy="60" rx="52" ry="18" stroke="#8ab4f8" strokeOpacity="0.4" strokeWidth="0.7" transform="rotate(-24 60 60)" />
      <circle cx="104" cy="45" r="2.4" fill="#8ab4f8" />
      <ellipse cx="60" cy="60" rx="52" ry="18" stroke="#9be3b0" strokeOpacity="0.25" strokeWidth="0.7" transform="rotate(38 60 60)" />
      <circle cx="19" cy="83" r="2" fill="#9be3b0" />
      <ellipse cx="60" cy="60" rx="52" ry="18" stroke="#e8a87f" strokeOpacity="0.25" strokeWidth="0.7" transform="rotate(84 60 60)" />
      <circle cx="63" cy="9" r="1.8" fill="#e8a87f" />
    </svg>
  );
}
