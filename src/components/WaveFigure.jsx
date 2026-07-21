// A little illustrated person waving hi. The waving arm is animated in CSS
// (.wave-arm). Warm palette to match the site.
export default function WaveFigure() {
  return (
    <svg
      className="wave-figure"
      viewBox="0 0 220 260"
      role="img"
      aria-label="A small illustration of Rashmi waving hello"
    >
      {/* soft shadow */}
      <ellipse cx="110" cy="246" rx="58" ry="9" fill="rgba(32,26,20,0.12)" />

      {/* back arm (still) */}
      <path d="M96 150 q -26 24 -30 54" fill="none" stroke="#c2410c" strokeWidth="15" strokeLinecap="round" />

      {/* body / dress */}
      <path d="M110 118 c -30 0 -40 22 -46 66 c -3 20 -4 34 -4 44 l 100 0 c 0 -10 -1 -24 -4 -44 c -6 -44 -16 -66 -42 -66 z" fill="#c2410c" />
      <path d="M110 118 c -30 0 -40 22 -46 66 l 92 0 c -6 -44 -16 -66 -46 -66 z" fill="#d4551b" />

      {/* legs */}
      <rect x="96" y="224" width="12" height="24" rx="6" fill="#8a5a3c" />
      <rect x="114" y="224" width="12" height="24" rx="6" fill="#8a5a3c" />

      {/* neck + head */}
      <rect x="103" y="96" width="14" height="20" rx="7" fill="#c98a5e" />
      <circle cx="110" cy="78" r="30" fill="#e0a274" />
      {/* hair */}
      <path d="M80 78 a 30 30 0 0 1 60 0 c 0 -4 -2 -8 -4 -12 c 6 8 8 24 4 40 l -8 -2 c 2 -10 0 -18 -4 -24 c -2 14 -10 20 -22 20 c -14 0 -22 -8 -24 -24 c -4 8 -6 18 -4 30 l -8 2 c -6 -20 -2 -40 14 -50 c -2 4 -4 8 -4 20 z" fill="#3a2a20" />
      <path d="M82 88 c -8 6 -12 18 -10 34 l 8 -2 c -2 -12 0 -22 6 -30 z" fill="#3a2a20" />

      {/* eyes + smile */}
      <circle cx="100" cy="80" r="3" fill="#2a1d14" />
      <circle cx="120" cy="80" r="3" fill="#2a1d14" />
      <path d="M101 90 q 9 8 18 0" fill="none" stroke="#2a1d14" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="94" cy="86" r="4" fill="rgba(194,65,12,0.25)" />
      <circle cx="126" cy="86" r="4" fill="rgba(194,65,12,0.25)" />

      {/* waving arm (animated) */}
      <g className="wave-arm">
        <path d="M124 148 q 30 -6 40 -34" fill="none" stroke="#c2410c" strokeWidth="15" strokeLinecap="round" />
        <circle cx="166" cy="112" r="11" fill="#e0a274" />
      </g>
    </svg>
  )
}
