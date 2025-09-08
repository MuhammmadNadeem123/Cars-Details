import React from "react";

export default function Skyline() {
  return (
    <svg
      aria-hidden
      className="absolute inset-x-0 bottom-0 w-full h-[42%]"
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
    >
      <rect width="1440" height="400" fill="#e6002b" />
      <g fill="#ffffff" fillOpacity="0.9">
        <rect x="40" y="180" width="80" height="120" />
        <rect x="140" y="150" width="120" height="150" />
        <rect x="300" y="210" width="60" height="90" />
        <polygon points="450,300 520,300 520,160 485,140 450,160" />
        <rect x="560" y="190" width="90" height="110" />
        <polygon points="700,300 830,300 830,160 765,130 700,160" />
        <rect x="880" y="200" width="70" height="100" />
        <rect x="980" y="170" width="110" height="130" />
        <polygon points="1140,300 1240,300 1240,180 1190,150 1140,180" />
      </g>
    </svg>
  );
}
