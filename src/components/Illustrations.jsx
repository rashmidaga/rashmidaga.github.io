/* Hand-drawn SVG artwork for each project scene.
   Everything animates with CSS defined in index.css (.illo-* rules). */

export function InsightAIArt() {
  return (
    <svg className="illo illo-insight" viewBox="0 0 520 400" role="img" aria-label="Illustration of an AI assistant turning a question into a chart">
      <defs>
        <linearGradient id="ins-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a4c" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      {/* question bubble */}
      <g className="ins-bubble">
        <rect x="30" y="28" rx="16" width="270" height="52" fill="#2a221b" stroke="#4a3a2c" />
        <circle cx="56" cy="54" r="9" fill="url(#ins-glow)" />
        <rect x="76" y="44" width="170" height="8" rx="4" fill="#6b584a" />
        <rect x="76" y="58" width="110" height="8" rx="4" fill="#4a3a2c" />
      </g>
      {/* agent nodes */}
      <g className="ins-net">
        <path className="ins-wire w1" d="M165 92 C 165 140, 110 140, 110 180" />
        <path className="ins-wire w2" d="M165 92 C 165 140, 260 140, 260 180" />
        <path className="ins-wire w3" d="M165 92 C 165 150, 400 130, 400 180" />
        <g className="ins-node n1"><circle cx="110" cy="196" r="17" /><text x="110" y="201">P</text></g>
        <g className="ins-node n2"><circle cx="260" cy="196" r="17" /><text x="260" y="201">Q</text></g>
        <g className="ins-node n3"><circle cx="400" cy="196" r="17" /><text x="400" y="201">X</text></g>
        <path className="ins-wire w4" d="M110 214 C 110 250, 200 244, 220 262" />
        <path className="ins-wire w5" d="M260 214 C 260 240, 245 248, 238 260" />
        <path className="ins-wire w6" d="M400 214 C 400 250, 300 244, 280 262" />
      </g>
      {/* answer card with growing bars */}
      <g className="ins-answer">
        <rect x="120" y="262" rx="16" width="280" height="112" fill="#241d16" stroke="#4a3a2c" />
        <rect className="ins-bar b1" x="150" y="296" width="26" height="56" rx="5" />
        <rect className="ins-bar b2" x="192" y="310" width="26" height="42" rx="5" />
        <rect className="ins-bar b3" x="234" y="284" width="26" height="68" rx="5" />
        <rect className="ins-bar b4" x="276" y="322" width="26" height="30" rx="5" />
        <rect className="ins-bar b5" x="318" y="300" width="26" height="52" rx="5" />
        <circle className="ins-spark" cx="370" cy="288" r="5" />
      </g>
    </svg>
  )
}

export function ParkingArt() {
  return (
    <svg className="illo illo-parking" viewBox="0 0 520 400" role="img"
      aria-label="Map showing where the car is parked and the short walking route to the destination">
      {/* city blocks */}
      <g fill="#e7ecf2">
        <rect x="20" y="26" width="190" height="140" rx="12" />
        <rect x="300" y="26" width="200" height="140" rx="12" />
        <rect x="20" y="238" width="190" height="140" rx="12" />
        <rect x="300" y="238" width="200" height="140" rx="12" />
      </g>
      {/* roads */}
      <g stroke="#cfd8e3" strokeWidth="3" strokeDasharray="15 15">
        <line x1="255" y1="8" x2="255" y2="392" />
        <line x1="8" y1="202" x2="512" y2="202" />
      </g>

      {/* PARKED CAR, in a marked bay */}
      <g>
        <rect x="86" y="286" width="74" height="44" rx="9" fill="#fff" stroke="#4f6bd8" strokeWidth="2.5" />
        <rect x="98" y="298" width="50" height="22" rx="6" fill="#4f6bd8" />
        <circle cx="108" cy="326" r="4.5" fill="#2c3c73" /><circle cx="138" cy="326" r="4.5" fill="#2c3c73" />
        <text x="123" y="352" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="700" fill="#4f6bd8">P</text>
      </g>
      <text x="123" y="278" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="12" fill="#5b6a80">you parked here</text>

      {/* WALKING ROUTE from the bay to the destination */}
      <path id="walk-route" className="walk-route"
        d="M150 300 C 210 300, 236 288, 255 250 C 274 212, 300 150, 356 126"
        fill="none" stroke="#2fa37a" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 12" />

      {/* little walker moving along the route */}
      <g className="walk-figure">
        <circle cx="0" cy="-11" r="5" fill="#0e5744" />
        <path d="M0 -6 v 9 M0 3 l -5 8 M0 3 l 5 8 M-5 -3 h 10" stroke="#0e5744" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <animateMotion dur="6s" repeatCount="indefinite" calcMode="linear">
          <mpath href="#walk-route" />
        </animateMotion>
      </g>

      {/* walk time badge */}
      <g>
        <rect x="196" y="186" width="112" height="34" rx="17" fill="#0e5744" />
        <path d="M212 197 v 6 M212 203 l -3 5 M212 203 l 3 5 M209 199 h 6" stroke="#eafff6" strokeWidth="2" strokeLinecap="round" fill="none" />
        <text x="228" y="208" fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="700" fill="#eafff6">4 min walk</text>
      </g>

      {/* DESTINATION pin */}
      <g>
        <circle className="park-pulse" cx="366" cy="118" r="16" fill="rgba(255,109,77,.28)" />
        <path d="M366 84 c -14 0 -23 10 -23 22 c 0 15 23 34 23 34 c 0 0 23 -19 23 -34 c 0 -12 -9 -22 -23 -22 z" fill="#ff6d4d" />
        <circle cx="366" cy="106" r="8" fill="#fff" />
      </g>
      <text x="366" y="70" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="12" fill="#5b6a80">your destination</text>
    </svg>
  )
}

export function RebalanceArt() {
  return (
    <svg className="illo illo-rebalance" viewBox="0 0 520 400" role="img" aria-label="Illustration of a portfolio being rebalanced across asset rings">
      {/* outer ring: three animated arcs */}
      <g className="reb-rings" transform="rotate(-90 230 200)">
        <circle className="reb-track" cx="230" cy="200" r="120" />
        <circle className="reb-arc a1" cx="230" cy="200" r="120" />
        <circle className="reb-arc a2" cx="230" cy="200" r="96" />
        <circle className="reb-arc a3" cx="230" cy="200" r="72" />
      </g>
      <g className="reb-center">
        <text className="reb-pct" x="230" y="194" textAnchor="middle">60 / 40</text>
        <text className="reb-sub" x="230" y="220" textAnchor="middle">target mix</text>
      </g>
      {/* drift ticks being pulled back */}
      <g className="reb-ticks">
        <line x1="230" y1="52" x2="230" y2="34" />
        <line x1="360" y1="130" x2="376" y2="121" />
        <line x1="360" y1="270" x2="376" y2="279" />
        <line x1="230" y1="348" x2="230" y2="366" />
        <line x1="100" y1="270" x2="84" y2="279" />
        <line x1="100" y1="130" x2="84" y2="121" />
      </g>
      {/* side ledger */}
      <g className="reb-ledger">
        <rect x="392" y="120" rx="14" width="112" height="160" />
        <rect className="reb-row r1" x="408" y="142" width="80" height="9" rx="4.5" />
        <rect className="reb-row r2" x="408" y="166" width="62" height="9" rx="4.5" />
        <rect className="reb-row r3" x="408" y="190" width="72" height="9" rx="4.5" />
        <rect className="reb-row r4" x="408" y="214" width="50" height="9" rx="4.5" />
        <g className="reb-check">
          <circle cx="424" cy="252" r="13" />
          <path d="M418 252 l 5 5 l 9 -10" />
        </g>
      </g>
    </svg>
  )
}

/* ------- Play page postcards ------- */

export function SwimArt() {
  return (
    <svg className="illo" viewBox="0 0 400 300" role="img" aria-label="Pool lanes with ripples">
      <rect width="400" height="300" rx="0" fill="#bfdbe4" />
      <g className="swim-lanes" stroke="#ffffff" strokeWidth="5" strokeDasharray="2 26" strokeLinecap="round">
        <line x1="0" y1="75" x2="400" y2="75" />
        <line x1="0" y1="150" x2="400" y2="150" />
        <line x1="0" y1="225" x2="400" y2="225" />
      </g>
      <g className="swim-ripples" fill="none" stroke="#8fb9c9" strokeWidth="3">
        <circle className="rip r1" cx="130" cy="112" r="18" />
        <circle className="rip r2" cx="130" cy="112" r="34" />
        <circle className="rip r3" cx="130" cy="112" r="50" />
      </g>
      <circle cx="130" cy="112" r="10" fill="#c2410c" />
      <path className="swim-arm" d="M130 112 q 24 -22 46 -8" stroke="#c2410c" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function RunArt() {
  return (
    <svg className="illo" viewBox="0 0 400 300" role="img" aria-label="A running track with a lap in progress">
      <rect width="400" height="300" fill="#e8d9c4" />
      <ellipse cx="200" cy="150" rx="150" ry="95" fill="none" stroke="#d6bfa2" strokeWidth="34" />
      <ellipse className="run-lap" cx="200" cy="150" rx="150" ry="95" fill="none" stroke="#c2410c" strokeWidth="8" strokeLinecap="round" />
      <circle className="run-dot" cx="200" cy="55" r="9" fill="#c2410c" />
      <text className="run-label" x="200" y="145" textAnchor="middle">5K</text>
      <text className="run-sub" x="200" y="172" textAnchor="middle">Oct 11 · lap by lap</text>
    </svg>
  )
}

export function TravelArt() {
  return (
    <svg className="illo" viewBox="0 0 400 300" role="img" aria-label="Canal houses and a plane route">
      <rect width="400" height="300" fill="#f3e7d3" />
      {/* canal houses */}
      <g className="travel-houses">
        <path d="M60 250 V 150 l 25 -22 l 25 22 V 250 Z" fill="#a3543a" />
        <path d="M118 250 V 135 l 25 -20 l 25 20 V 250 Z" fill="#8a6a4f" />
        <path d="M176 250 V 155 l 23 -24 l 23 24 V 250 Z" fill="#b8764e" />
      </g>
      <g fill="#f3e7d3">
        <rect x="74" y="170" width="14" height="18" rx="2" />
        <rect x="74" y="200" width="14" height="18" rx="2" />
        <rect x="132" y="158" width="14" height="18" rx="2" />
        <rect x="132" y="190" width="14" height="18" rx="2" />
        <rect x="188" y="176" width="14" height="18" rx="2" />
      </g>
      <rect y="250" width="400" height="50" fill="#9cb8bf" />
      {/* dashed flight path + plane */}
      <path id="travel-path" className="travel-path" d="M40 90 C 140 30, 260 30, 366 74" fill="none" />
      <g className="travel-plane">
        <path d="M0 0 l 18 6 l -18 6 l 4 -6 z" fill="#c2410c" />
        <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
          <mpath href="#travel-path" />
        </animateMotion>
      </g>
      <circle cx="366" cy="74" r="6" fill="#c2410c" />
    </svg>
  )
}

export function CoffeeArt() {
  return (
    <svg className="illo" viewBox="0 0 400 300" role="img" aria-label="A coffee cup with rising steam">
      <rect width="400" height="300" fill="#efe0cd" />
      <g className="coffee-steam" stroke="#a98d6f" strokeWidth="5" fill="none" strokeLinecap="round">
        <path className="st s1" d="M170 118 c 12 -18 -12 -30 2 -48" />
        <path className="st s2" d="M200 110 c 12 -18 -12 -30 2 -48" />
        <path className="st s3" d="M230 118 c 12 -18 -12 -30 2 -48" />
      </g>
      <path d="M130 150 h 140 v 52 a 70 58 0 0 1 -140 0 Z" fill="#fffcf8" stroke="#d8c3aa" strokeWidth="3" />
      <path d="M270 160 h 22 a 20 20 0 0 1 0 40 h -26" fill="none" stroke="#d8c3aa" strokeWidth="9" />
      <ellipse cx="200" cy="152" rx="70" ry="12" fill="#7c4a2d" />
      <rect x="120" y="242" width="160" height="8" rx="4" fill="#d8c3aa" />
    </svg>
  )
}

export function BookArt() {
  return (
    <svg className="illo" viewBox="0 0 400 300" role="img" aria-label="An open book">
      <rect width="400" height="300" fill="#e5dbc9" />
      <path d="M200 90 c -34 -20 -84 -20 -110 -6 v 130 c 26 -14 76 -14 110 6 c 34 -20 84 -20 110 -6 V 84 c -26 -14 -76 -14 -110 6 z" fill="#fffcf8" stroke="#c9b491" strokeWidth="3" />
      <line x1="200" y1="90" x2="200" y2="220" stroke="#c9b491" strokeWidth="3" />
      <g className="book-lines" stroke="#c9b491" strokeWidth="4" strokeLinecap="round">
        <line x1="116" y1="116" x2="180" y2="112" />
        <line x1="116" y1="140" x2="180" y2="136" />
        <line x1="116" y1="164" x2="166" y2="160" />
        <line x1="220" y1="112" x2="284" y2="116" />
        <line x1="220" y1="136" x2="284" y2="140" />
        <line x1="220" y1="160" x2="270" y2="164" />
      </g>
      <circle className="book-dot" cx="284" cy="188" r="7" fill="#c2410c" />
    </svg>
  )
}

export function CityArt() {
  return (
    <svg className="illo" viewBox="0 0 400 300" role="img" aria-label="A city skyline at dusk">
      <rect width="400" height="300" fill="#e9d4bd" />
      <circle className="city-sun" cx="300" cy="90" r="34" fill="#c2410c" opacity="0.85" />
      <g fill="#8a6a4f">
        <rect x="30" y="150" width="52" height="150" />
        <rect x="96" y="110" width="60" height="190" />
        <rect x="170" y="170" width="44" height="130" />
        <rect x="228" y="130" width="56" height="170" />
        <rect x="298" y="180" width="70" height="120" />
      </g>
      <g className="city-lights" fill="#ffd9a0">
        <rect x="110" y="130" width="10" height="12" />
        <rect x="132" y="158" width="10" height="12" />
        <rect x="242" y="150" width="10" height="12" />
        <rect x="262" y="184" width="10" height="12" />
        <rect x="44" y="172" width="10" height="12" />
        <rect x="312" y="200" width="10" height="12" />
      </g>
    </svg>
  )
}

/* Abstract monogram used on the About page. */
export function MonogramArt() {
  return (
    <svg className="illo illo-monogram" viewBox="0 0 300 300" role="img" aria-label="Abstract monogram of the letter R surrounded by orbiting data points">
      <circle cx="150" cy="150" r="118" fill="none" stroke="rgba(194,65,12,0.2)" strokeDasharray="3 10" />
      <g className="mono-orbit">
        <circle cx="150" cy="32" r="7" fill="#c2410c" />
        <circle cx="258" cy="196" r="5" fill="#a05c32" />
        <circle cx="58" cy="220" r="6" fill="#e8956d" />
      </g>
      <text className="mono-r" x="150" y="196" textAnchor="middle">R</text>
    </svg>
  )
}

/* DoseGuide: pill bottle, dose clock, and the caregiver's phone lighting up. */
export function DoseGuideArt() {
  return (
    <svg className="illo illo-dose" viewBox="0 0 520 400" role="img" aria-label="Illustration of medication tracking with a caregiver notification">
      {/* pill bottle */}
      <g>
        <rect x="80" y="120" width="120" height="180" rx="16" fill="#fffcf8" stroke="#d8c3aa" strokeWidth="3" />
        <rect x="80" y="96" width="120" height="36" rx="10" fill="#c2410c" />
        <rect x="98" y="160" width="84" height="52" rx="8" fill="#f6e7d6" />
        <rect x="108" y="174" width="64" height="8" rx="4" fill="#b8926a" />
        <rect x="108" y="190" width="44" height="8" rx="4" fill="#d8c3aa" />
      </g>
      {/* pills */}
      <g className="dose-pills">
        <ellipse cx="250" cy="286" rx="20" ry="11" fill="#e8956d" transform="rotate(-18 250 286)" />
        <ellipse cx="288" cy="300" rx="20" ry="11" fill="#8a6a4f" transform="rotate(12 288 300)" />
        <circle cx="268" cy="258" r="10" fill="#c2410c" />
      </g>
      {/* dose clock */}
      <g className="dose-clock">
        <circle cx="330" cy="150" r="58" fill="#fffcf8" stroke="#d8c3aa" strokeWidth="3" />
        <circle cx="330" cy="150" r="4.5" fill="#c2410c" />
        <line className="dose-hand" x1="330" y1="150" x2="330" y2="112" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
        <line x1="330" y1="150" x2="356" y2="150" stroke="#8a6a4f" strokeWidth="4" strokeLinecap="round" />
        <g stroke="#d8c3aa" strokeWidth="3" strokeLinecap="round">
          <line x1="330" y1="98" x2="330" y2="106" /><line x1="382" y1="150" x2="374" y2="150" />
          <line x1="330" y1="202" x2="330" y2="194" /><line x1="278" y1="150" x2="286" y2="150" />
        </g>
      </g>
      {/* caregiver phone */}
      <g>
        <rect x="410" y="180" width="76" height="140" rx="14" fill="#241d16" />
        <rect x="418" y="192" width="60" height="116" rx="8" fill="#f6ead8" />
        <g className="dose-ping">
          <rect x="424" y="200" width="48" height="30" rx="7" fill="#c2410c" />
          <circle cx="432" cy="215" r="4" fill="#ffd9a0" />
          <rect x="440" y="209" width="26" height="5" rx="2.5" fill="#ffd9a0" />
          <rect x="440" y="218" width="18" height="5" rx="2.5" fill="rgba(255,217,160,.6)" />
        </g>
        <circle className="dose-ping-ring" cx="448" cy="180" r="12" fill="none" stroke="#c2410c" strokeWidth="3" />
      </g>
      <path d="M270 180 q 40 40 130 24" fill="none" stroke="#d8c3aa" strokeWidth="3" strokeDasharray="7 8" />
    </svg>
  )
}

/* Ballast keeps the balance-ring artwork. */
export { RebalanceArt as BallastArt }


/* ------- City postcards, painted with light (less comic, more dusk) ------- */

export function MumbaiArt() {
  return (
    <svg className="illo travel-art" viewBox="0 0 400 300" role="img" aria-label="The Gateway of India at golden hour, boats on the harbour">
      <defs>
        <linearGradient id="mum-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c3a56" /><stop offset="45%" stopColor="#b06a4e" />
          <stop offset="75%" stopColor="#e8a25e" /><stop offset="100%" stopColor="#f6c98a" />
        </linearGradient>
        <linearGradient id="mum-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9995f" /><stop offset="100%" stopColor="#5c4a54" />
        </linearGradient>
        <radialGradient id="mum-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe9b8" /><stop offset="60%" stopColor="#f9b45f" stopOpacity=".85" />
          <stop offset="100%" stopColor="#f9b45f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="230" fill="url(#mum-sky)" />
      <circle cx="290" cy="150" r="60" fill="url(#mum-sun)" />
      <circle cx="290" cy="150" r="16" fill="#ffe9b8" />
      {/* haze skyline */}
      <g fill="#7a5a58" opacity=".5">
        <rect x="8" y="150" width="26" height="66" /><rect x="40" y="164" width="20" height="52" />
        <rect x="352" y="158" width="22" height="58" /><rect x="378" y="170" width="16" height="46" />
      </g>
      {/* Gateway silhouette with depth */}
      <g>
        <path d="M120 216 V128 h12 v-16 h10 l4 -12 h4 v-10 l8 -12 8 12 v10 h4 l4 12 h10 v16 h12 v88 z"
          fill="#3a2c30" transform="translate(45 0)" />
        <path d="M132 216 V150 a34 38 0 0 1 68 0 v66 z" fill="#57403f" transform="translate(45 0)" />
        <path d="M132 216 V150 a34 38 0 0 1 68 0 v66 z" fill="url(#mum-sun)" opacity=".28" transform="translate(45 0)" />
        <rect x="120" y="128" width="12" height="88" fill="#2e2226" transform="translate(45 0)" />
        <rect x="220" y="128" width="12" height="88" fill="#453337" transform="translate(45 0)" />
      </g>
      {/* sea with reflections */}
      <rect y="216" width="400" height="84" fill="url(#mum-sea)" />
      <g stroke="#f4c184" strokeLinecap="round" opacity=".65">
        <line x1="268" y1="228" x2="312" y2="228" strokeWidth="3" />
        <line x1="278" y1="240" x2="304" y2="240" strokeWidth="2.5" />
        <line x1="272" y1="254" x2="310" y2="254" strokeWidth="2" opacity=".5" />
        <line x1="150" y1="236" x2="200" y2="236" strokeWidth="2" opacity=".35" />
      </g>
      {/* boats, dark against the light */}
      <g fill="#241a1e">
        <path d="M60 252 h44 l-7 10 h-30 z" /><rect x="80" y="230" width="3" height="22" rx="1.5" />
        <path d="M310 268 h36 l-6 8 h-24 z" /><rect x="326" y="250" width="2.5" height="18" rx="1.2" />
      </g>
    </svg>
  )
}

export function BostonArt() {
  return (
    <svg className="illo travel-art" viewBox="0 0 400 300" role="img" aria-label="The Boston skyline at dusk reflected in the Charles river">
      <defs>
        <linearGradient id="bos-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d2b4a" /><stop offset="55%" stopColor="#5a5f8c" />
          <stop offset="85%" stopColor="#c8798a" /><stop offset="100%" stopColor="#eba381" />
        </linearGradient>
        <linearGradient id="bos-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8d6b7e" /><stop offset="100%" stopColor="#2c2f4a" />
        </linearGradient>
        <linearGradient id="bos-tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2c3350" /><stop offset="50%" stopColor="#46507a" />
          <stop offset="100%" stopColor="#2c3350" />
        </linearGradient>
      </defs>
      <rect width="400" height="228" fill="url(#bos-sky)" />
      <circle cx="96" cy="96" r="34" fill="#f3d9b0" opacity=".9" />
      <circle cx="96" cy="96" r="52" fill="#f3d9b0" opacity=".18" />
      {/* far bank haze */}
      <rect y="196" width="400" height="32" fill="#232a44" opacity=".7" />
      {/* skyline */}
      <g>
        <rect x="36" y="150" width="30" height="78" fill="#2a3150" />
        <rect x="72" y="128" width="26" height="100" fill="#333c60" />
        <polygon points="150,228 150,96 168,80 186,96 186,228" fill="url(#bos-tower)" />
        <rect x="196" y="112" width="34" height="116" fill="#3b4468" />
        <rect x="238" y="140" width="26" height="88" fill="#2a3150" />
        <rect x="272" y="120" width="30" height="108" fill="#374064" />
        <rect x="310" y="156" width="24" height="72" fill="#2a3150" />
        <rect x="342" y="168" width="26" height="60" fill="#333c60" />
      </g>
      {/* lit windows, irregular like real evenings */}
      <g fill="#ffd9a0">
        <rect x="78" y="140" width="5" height="7" /><rect x="88" y="158" width="5" height="7" opacity=".7" />
        <rect x="203" y="126" width="5" height="7" /><rect x="214" y="148" width="5" height="7" opacity=".6" />
        <rect x="203" y="170" width="5" height="7" opacity=".8" /><rect x="278" y="136" width="5" height="7" />
        <rect x="288" y="160" width="5" height="7" opacity=".65" /><rect x="246" y="152" width="4" height="6" opacity=".7" />
        <rect x="160" y="110" width="4" height="6" /><rect x="170" y="130" width="4" height="6" opacity=".7" />
        <rect x="316" y="168" width="4" height="6" opacity=".8" />
      </g>
      {/* the Charles with reflections */}
      <rect y="228" width="400" height="72" fill="url(#bos-river)" />
      <g opacity=".5">
        <rect x="150" y="228" width="36" height="60" fill="#46507a" opacity=".45" />
        <rect x="196" y="228" width="34" height="48" fill="#3b4468" opacity=".4" />
      </g>
      <g stroke="#e8c9a0" strokeLinecap="round" opacity=".55">
        <line x1="160" y1="240" x2="180" y2="240" strokeWidth="2.5" />
        <line x1="166" y1="252" x2="178" y2="252" strokeWidth="2" opacity=".7" />
        <line x1="82" y1="244" x2="104" y2="244" strokeWidth="2" opacity=".5" />
      </g>
      {/* sailboat silhouette */}
      <g fill="#171c30">
        <path d="M300 262 l0 -26 l16 26 z" />
        <path d="M298 262 l0 -20 l-10 20 z" opacity=".85" />
        <path d="M282 262 h44 l-6 8 h-32 z" />
      </g>
    </svg>
  )
}

export function AmsterdamArt() {
  return (
    <svg className="illo travel-art" viewBox="0 0 400 300" role="img" aria-label="Amsterdam canal houses at dusk with lit windows and a bicycle by the water">
      <defs>
        <linearGradient id="ams-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#31456b" /><stop offset="70%" stopColor="#8d7a92" />
          <stop offset="100%" stopColor="#d9a58a" />
        </linearGradient>
        <linearGradient id="ams-canal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6d6480" /><stop offset="100%" stopColor="#2a2c42" />
        </linearGradient>
      </defs>
      <rect width="400" height="236" fill="url(#ams-sky)" />
      <circle cx="330" cy="70" r="22" fill="#f3e2c0" opacity=".9" />
      <circle cx="330" cy="70" r="38" fill="#f3e2c0" opacity=".14" />
      {/* canal houses, gabled, with depth shading */}
      <g stroke="#241f2b" strokeWidth="1.5">
        <path d="M36 236 V126 l12 -10 l4 -12 l8 -6 l8 6 l4 12 l12 10 V236 Z" fill="#6e3a33" />
        <path d="M92 236 V112 l24 -22 l24 22 V236 Z" fill="#54413a" />
        <path d="M148 236 V132 l10 -8 l12 -14 l12 14 l10 8 V236 Z" fill="#7c503c" />
        <path d="M200 236 V118 c 0 -10 24 -22 24 -22 c 0 0 24 12 24 22 V236 Z" fill="#4c5548" />
        <path d="M256 236 V136 l22 -20 l22 20 V236 Z" fill="#6e4438" />
      </g>
      {/* warm lit windows with glow */}
      <g>
        {[
          [54, 150], [54, 184], [108, 138], [108, 172], [108, 204], [166, 156], [166, 190],
          [216, 140], [216, 174], [272, 158], [272, 192],
        ].map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width="14" height="20" rx="2" fill="#ffd992" style={{ fill: '#ffd992' }} opacity=".95" />
            <rect x={x - 3} y={y - 3} width="20" height="26" rx="4" fill="#ffd992" opacity=".18" />
          </g>
        ))}
      </g>
      {/* canal + reflections */}
      <rect y="236" width="400" height="64" fill="url(#ams-canal)" />
      <g opacity=".45">
        <rect x="92" y="236" width="48" height="52" fill="#54413a" opacity=".5" />
        <rect x="200" y="236" width="48" height="44" fill="#4c5548" opacity=".5" />
      </g>
      <g stroke="#f0c98e" strokeLinecap="round" opacity=".6">
        <line x1="110" y1="248" x2="126" y2="248" strokeWidth="2.5" />
        <line x1="114" y1="260" x2="124" y2="260" strokeWidth="2" opacity=".7" />
        <line x1="220" y1="252" x2="236" y2="252" strokeWidth="2" opacity=".6" />
      </g>
      {/* railing + bicycle silhouette */}
      <line x1="0" y1="236" x2="400" y2="236" stroke="#1d1a26" strokeWidth="3" />
      <g stroke="#171420" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <circle cx="316" cy="222" r="14" /><circle cx="352" cy="222" r="14" />
        <path d="M316 222 l 11 -21 h 13 M340 201 l 12 21 M340 201 l -5 0" />
        <path d="M352 201 l 5 -5" />
      </g>
    </svg>
  )
}

export function ViennaArt() {
  return (
    <svg className="illo travel-art" viewBox="0 0 400 300" role="img" aria-label="The Vienna Riesenrad ferris wheel against a violet evening sky">
      <defs>
        <linearGradient id="vie-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241f3e" /><stop offset="60%" stopColor="#5c4a72" />
          <stop offset="100%" stopColor="#c7828e" />
        </linearGradient>
        <linearGradient id="vie-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3050" /><stop offset="100%" stopColor="#221d34" />
        </linearGradient>
      </defs>
      <rect width="400" height="252" fill="url(#vie-sky)" />
      <circle cx="82" cy="74" r="18" fill="#f2e6c8" opacity=".95" />
      <circle cx="82" cy="74" r="32" fill="#f2e6c8" opacity=".14" />
      <g fill="#f2e6c8" opacity=".8">
        <circle cx="150" cy="46" r="1.6" /><circle cx="210" cy="30" r="1.2" /><circle cx="330" cy="52" r="1.5" />
        <circle cx="368" cy="96" r="1.2" /><circle cx="40" cy="130" r="1.3" />
      </g>
      {/* wheel, structural silhouette with warm cabin lights */}
      <g transform="translate(238 140)">
        <circle r="92" fill="none" stroke="#221c30" strokeWidth="5" />
        <circle r="92" fill="none" stroke="#f0b268" strokeWidth="1.5" opacity=".5" />
        <g stroke="#221c30" strokeWidth="2.6">
          <line x1="0" y1="-92" x2="0" y2="92" /><line x1="-92" y1="0" x2="92" y2="0" />
          <line x1="-65" y1="-65" x2="65" y2="65" /><line x1="-65" y1="65" x2="65" y2="-65" />
          <line x1="-88" y1="-25" x2="88" y2="25" /><line x1="-25" y1="-88" x2="25" y2="88" />
        </g>
        {[[0, -92], [65, -65], [92, 0], [65, 65], [0, 92], [-65, 65], [-92, 0], [-65, -65]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 7} y={y - 4} width="14" height="12" rx="2.5" fill="#2c2438" stroke="#171226" />
            <rect x={x - 4} y={y - 1} width="8" height="6" rx="1.5" fill="#ffcf8a" opacity=".92" />
          </g>
        ))}
        <circle r="7" fill="#171226" />
      </g>
      {/* support legs + trees */}
      <path d="M212 252 L238 152 L264 252" fill="none" stroke="#221c30" strokeWidth="6" strokeLinecap="round" />
      <g fill="#2a2440">
        <ellipse cx="60" cy="244" rx="34" ry="18" /><ellipse cx="118" cy="250" rx="26" ry="13" />
        <ellipse cx="352" cy="246" rx="30" ry="16" />
      </g>
      <rect y="252" width="400" height="48" fill="url(#vie-ground)" />
      <g stroke="#f0b268" strokeLinecap="round" opacity=".5">
        <line x1="226" y1="266" x2="252" y2="266" strokeWidth="2.5" />
        <line x1="232" y1="278" x2="248" y2="278" strokeWidth="2" opacity=".6" />
      </g>
    </svg>
  )
}
