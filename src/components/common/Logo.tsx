"use client";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "w-12 h-12" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 120 130"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hexagon Background */}
      <polygon points="60,10 110,38 110,92 60,120 10,92 10,38" fill="#1f1f1f" />

      {/* Yellow Right Half */}
      <polyline
        points="60,10 110,38 110,92 60,120"
        stroke="#fef08a"
        strokeWidth="12"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Green Left Half */}
      <polyline
        points="60,120 10,92 10,38 60,10"
        stroke="#4ade80"
        strokeWidth="12"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Text TSEC */}
      <text
        x="60"
        y="58"
        fill="#8a8a8a"
        fontSize="24"
        fontFamily="serif"
        textAnchor="middle"
        letterSpacing="2"
      >
        TSEC
      </text>

      {/* Text C0deCell */}
      <text
        x="60"
        y="88"
        fill="#ffffff"
        fontSize="22"
        fontFamily="monospace"
        textAnchor="middle"
        fontWeight="bold"
      >
        C<tspan fill="#fef08a">0</tspan>deCell
      </text>
    </svg>
  );
}
