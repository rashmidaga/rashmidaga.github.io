/* Ten little landscape archetypes, each recoloured per place so no two
   postcards look quite the same. Every scene draws into a 200x150 box. */

const Sky = ({ p }) => (
  <>
    <defs>
      <linearGradient id={p.id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={p.sky1} />
        <stop offset="100%" stopColor={p.sky2} />
      </linearGradient>
    </defs>
    <rect width="200" height="150" fill={`url(#${p.id})`} />
  </>
)

export function CityScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <circle cx="152" cy="38" r="13" fill={p.accent} opacity=".9" />
      <g fill={p.land}>
        <rect x="10" y="82" width="20" height="68" />
        <rect x="34" y="62" width="26" height="88" />
        <rect x="64" y="46" width="18" height="104" />
        <rect x="86" y="72" width="24" height="78" />
        <rect x="114" y="56" width="20" height="94" />
        <rect x="138" y="78" width="26" height="72" />
        <rect x="168" y="66" width="22" height="84" />
      </g>
      <g fill={p.lit} opacity=".85">
        <rect x="40" y="72" width="4" height="5" /><rect x="50" y="86" width="4" height="5" />
        <rect x="68" y="58" width="4" height="5" /><rect x="72" y="76" width="4" height="5" />
        <rect x="119" y="68" width="4" height="5" /><rect x="126" y="88" width="4" height="5" />
        <rect x="145" y="92" width="4" height="5" /><rect x="174" y="80" width="4" height="5" />
      </g>
      <rect y="142" width="200" height="8" fill={p.ink} opacity=".35" />
    </>
  )
}

export function CoastScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <circle cx="150" cy="42" r="15" fill={p.accent} opacity=".92" />
      <rect y="88" width="200" height="42" fill={p.sea} />
      <g stroke={p.lit} strokeWidth="2" strokeLinecap="round" opacity=".55" fill="none">
        <path d="M16 100 q 10 -5 20 0 t 20 0" />
        <path d="M120 110 q 10 -5 20 0 t 20 0" />
        <path d="M52 120 q 10 -5 20 0 t 20 0" />
      </g>
      <path d="M0 130 q 50 -10 100 0 t 100 0 v20 H0 z" fill={p.land} />
      <g fill={p.ink} opacity=".8">
        <path d="M28 130 l4 -22 l4 22 z" />
        <circle cx="32" cy="106" r="7" />
      </g>
    </>
  )
}

export function MountainScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <circle cx="40" cy="34" r="11" fill={p.accent} opacity=".85" />
      <path d="M-10 150 L46 66 L92 150 z" fill={p.land} />
      <path d="M46 66 L64 92 L28 92 z" fill={p.lit} opacity=".9" />
      <path d="M60 150 L120 52 L182 150 z" fill={p.ink} opacity=".82" />
      <path d="M120 52 L142 84 L98 84 z" fill={p.lit} />
      <path d="M150 150 L196 88 L230 150 z" fill={p.land} opacity=".8" />
      <rect y="144" width="200" height="6" fill={p.ink} opacity=".4" />
    </>
  )
}

export function ForestScene({ p }) {
  const tree = (x, y, s, fill) => (
    <path key={`${x}-${y}`} d={`M${x} ${y} l${-9 * s} ${22 * s} h${18 * s} z`} fill={fill} />
  )
  return (
    <>
      <Sky p={p} />
      <circle cx="158" cy="34" r="12" fill={p.accent} opacity=".8" />
      <path d="M0 108 q 50 -18 100 -2 t 100 -6 v50 H0 z" fill={p.land} />
      <g>
        {[[24, 78], [52, 70], [80, 82], [110, 72], [140, 84], [170, 74]].map(([x, y], i) =>
          tree(x, y, 1.25, i % 2 ? p.ink : p.lit))}
        {[[38, 96], [66, 100], [96, 94], [126, 102], [156, 96], [186, 100]].map(([x, y]) =>
          tree(x, y, 1, p.ink))}
      </g>
      <rect y="140" width="200" height="10" fill={p.ink} opacity=".45" />
    </>
  )
}

export function WaterfallScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <path d="M0 40 h74 v70 H0 z" fill={p.land} />
      <path d="M126 40 h74 v70 h-74 z" fill={p.land} />
      <rect x="74" y="40" width="52" height="76" fill={p.lit} opacity=".95" />
      <g stroke={p.sky1} strokeWidth="2" opacity=".45">
        <line x1="86" y1="44" x2="86" y2="112" /><line x1="100" y1="44" x2="100" y2="112" />
        <line x1="114" y1="44" x2="114" y2="112" />
      </g>
      <rect y="112" width="200" height="38" fill={p.sea} />
      <g fill={p.lit} opacity=".7">
        <ellipse cx="100" cy="118" rx="30" ry="7" />
        <ellipse cx="100" cy="128" rx="44" ry="6" opacity=".6" />
      </g>
      <g fill={p.ink} opacity=".35">
        <rect x="0" y="32" width="74" height="10" /><rect x="126" y="32" width="74" height="10" />
      </g>
    </>
  )
}

export function LighthouseScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <rect y="96" width="200" height="54" fill={p.sea} />
      <path d="M0 118 q 60 -16 120 -4 t 80 -6 v42 H0 z" fill={p.land} />
      <g>
        <path d="M128 116 L134 52 h14 l6 64 z" fill={p.lit} />
        <path d="M133 92 h16 v10 h-16 z" fill={p.accent} opacity=".9" />
        <path d="M133 68 h16 v10 h-16 z" fill={p.accent} opacity=".9" />
        <rect x="131" y="44" width="20" height="10" rx="2" fill={p.ink} />
        <path d="M151 49 l40 -12 v24 z" fill={p.accent} opacity=".45" />
      </g>
      <g stroke={p.lit} strokeWidth="2" opacity=".5" fill="none">
        <path d="M18 106 q 10 -5 20 0 t 20 0" />
        <path d="M58 122 q 10 -5 20 0 t 20 0" />
      </g>
    </>
  )
}

export function LakeScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <circle cx="158" cy="32" r="11" fill={p.accent} opacity=".85" />
      <path d="M-6 92 L44 44 L92 92 z" fill={p.ink} opacity=".85" />
      <path d="M44 44 L60 62 L28 62 z" fill={p.lit} />
      <path d="M70 92 L124 50 L178 92 z" fill={p.land} />
      <path d="M124 50 L138 68 L110 68 z" fill={p.lit} opacity=".9" />
      <rect y="92" width="200" height="58" fill={p.sea} />
      <g opacity=".4">
        <path d="M-6 92 L44 138 L92 92 z" fill={p.ink} />
        <path d="M70 92 L124 132 L178 92 z" fill={p.land} />
      </g>
      <g stroke={p.lit} strokeWidth="1.6" opacity=".55">
        <line x1="20" y1="104" x2="56" y2="104" /><line x1="120" y1="114" x2="160" y2="114" />
        <line x1="60" y1="126" x2="96" y2="126" />
      </g>
    </>
  )
}

export function SnowScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <g fill={p.lit} opacity=".9">
        <circle cx="30" cy="26" r="2" /><circle cx="76" cy="16" r="1.6" />
        <circle cx="120" cy="30" r="2" /><circle cx="168" cy="20" r="1.6" />
        <circle cx="54" cy="46" r="1.5" /><circle cx="146" cy="52" r="1.8" />
      </g>
      <path d="M-10 120 L40 68 L88 120 z" fill={p.land} />
      <path d="M60 120 L112 60 L166 120 z" fill={p.ink} opacity=".8" />
      <path d="M112 60 L128 78 L96 78 z" fill={p.lit} />
      <path d="M0 120 q 50 -12 100 0 t 100 -4 v34 H0 z" fill={p.lit} />
      <g>
        <path d="M36 132 v-16 l14 -10 l14 10 v16 z" fill={p.accent} />
        <path d="M32 116 l18 -13 l18 13 z" fill={p.ink} opacity=".75" />
        <rect x="46" y="122" width="8" height="10" fill={p.lit} opacity=".9" />
      </g>
    </>
  )
}

export function BridgeScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <circle cx="42" cy="34" r="12" fill={p.accent} opacity=".8" />
      <rect y="112" width="200" height="38" fill={p.sea} />
      <g stroke={p.land} strokeWidth="5" fill="none">
        <path d="M0 96 q 50 -44 100 0 q 50 44 100 0" />
      </g>
      <g fill={p.land}>
        <rect x="46" y="52" width="7" height="70" /><rect x="146" y="52" width="7" height="70" />
        <rect x="40" y="44" width="19" height="9" /><rect x="140" y="44" width="19" height="9" />
      </g>
      <g stroke={p.land} strokeWidth="1.6" opacity=".75">
        <line x1="66" y1="86" x2="66" y2="106" /><line x1="86" y1="78" x2="86" y2="106" />
        <line x1="106" y1="78" x2="106" y2="106" /><line x1="126" y1="86" x2="126" y2="106" />
      </g>
      <rect y="104" width="200" height="6" fill={p.ink} opacity=".8" />
      <g stroke={p.lit} strokeWidth="1.8" opacity=".45">
        <line x1="24" y1="126" x2="60" y2="126" /><line x1="130" y1="134" x2="168" y2="134" />
      </g>
    </>
  )
}

export function GeyserScene({ p }) {
  return (
    <>
      <Sky p={p} />
      <circle cx="164" cy="30" r="11" fill={p.accent} opacity=".8" />
      <path d="M0 116 q 50 -14 100 -2 t 100 -8 v44 H0 z" fill={p.land} />
      <g fill={p.lit} opacity=".92">
        <path d="M92 116 q -8 -46 8 -70 q 16 24 8 70 z" />
        <ellipse cx="100" cy="42" rx="16" ry="10" opacity=".7" />
        <ellipse cx="86" cy="58" rx="9" ry="6" opacity=".5" />
        <ellipse cx="115" cy="62" rx="8" ry="5" opacity=".5" />
      </g>
      <ellipse cx="100" cy="118" rx="30" ry="8" fill={p.sea} opacity=".85" />
      <g fill={p.ink} opacity=".7">
        <path d="M22 116 l-7 18 h14 z" /><path d="M40 120 l-6 14 h12 z" />
        <path d="M172 118 l-7 16 h14 z" />
      </g>
    </>
  )
}

export const SCENES = {
  city: CityScene,
  coast: CoastScene,
  mountain: MountainScene,
  forest: ForestScene,
  waterfall: WaterfallScene,
  lighthouse: LighthouseScene,
  lake: LakeScene,
  snow: SnowScene,
  bridge: BridgeScene,
  geyser: GeyserScene,
}

// Colour sets. Each place picks one so neighbouring cards differ.
export const PALETTES = [
  { sky1: '#f6c37a', sky2: '#e98a5f', land: '#5c3f52', ink: '#2f1f34', lit: '#ffe6b8', sea: '#9c6a72', accent: '#fff0c2' },
  { sky1: '#2b3f6b', sky2: '#7a6a9e', land: '#22304f', ink: '#151d33', lit: '#ffd9a0', sea: '#33507a', accent: '#f5e7c8' },
  { sky1: '#bfe3ef', sky2: '#7fc0d6', land: '#3f6f5f', ink: '#22443c', lit: '#f2fbff', sea: '#4e9ab5', accent: '#ffd98a' },
  { sky1: '#ffd9c2', sky2: '#f2a48c', land: '#7a4a48', ink: '#3d2529', lit: '#fff3e2', sea: '#c67d75', accent: '#ffe9a8' },
  { sky1: '#dcecd6', sky2: '#9cc59a', land: '#3c5a3a', ink: '#22381f', lit: '#f4ffe9', sea: '#6fa38c', accent: '#f7d377' },
  { sky1: '#3a4a7a', sky2: '#6f7fae', land: '#2c3557', ink: '#1a2038', lit: '#e8f0ff', sea: '#41598c', accent: '#ffd6a5' },
  { sky1: '#f9e0b0', sky2: '#e4a86a', land: '#6b5230', ink: '#3a2c18', lit: '#fff6dd', sea: '#b58b52', accent: '#fff2c4' },
  { sky1: '#cfd9ea', sky2: '#98a9c9', land: '#4a5570', ink: '#2b3247', lit: '#ffffff', sea: '#6b7f9e', accent: '#ffe0b0' },
]
