const SNOW_BACK_PATH =
  'M0,126 C40,112 80,100 140,100 C210,100 240,124 300,130 C360,134 400,104 470,100 C540,96 580,122 640,128 C700,132 760,96 830,96 C900,96 940,126 1000,130 C1060,132 1110,100 1170,102 C1230,104 1270,128 1320,132 C1370,134 1400,124 1440,120 L1440,198 L0,198 Z'

const SNOW_MID_PATH =
  'M0,150 C30,138 60,132 95,134 C140,137 160,156 205,160 C250,162 270,138 315,130 C360,122 390,150 440,158 C485,164 510,140 560,136 C615,132 645,158 695,162 C745,164 770,128 830,122 C885,117 915,148 965,158 C1015,166 1040,146 1090,140 C1140,134 1170,160 1220,162 C1270,164 1295,136 1345,130 C1385,126 1415,140 1440,146 L1440,200 L0,200 Z'

const SNOW_GREEN_BASE_PATH =
  'M0,180 C80,172 140,186 220,184 C300,182 350,174 430,176 C510,178 560,188 640,186 C720,184 770,174 850,176 C930,178 980,188 1060,186 C1140,184 1190,174 1270,176 C1350,178 1400,184 1440,180 L1440,220 L0,220 Z'

const SNOW_SHADOW_PATH =
  'M0,196 C80,202 160,198 240,200 C320,202 400,194 480,198 C560,202 640,202 720,202 C800,202 880,196 960,198 C1040,200 1120,202 1200,198 C1280,194 1360,200 1440,196 L1440,210 C1360,214 1280,208 1200,212 C1120,216 1040,212 960,212 C880,212 800,216 720,214 C640,212 560,210 480,212 C400,214 320,210 240,212 C160,214 80,212 0,210 Z'

const SNOW_FRONT_PATH =
  'M0,158 C30,146 55,138 92,140 C135,142 152,164 196,168 C238,170 262,140 308,132 C352,125 384,150 430,160 C470,168 498,146 548,138 C596,131 626,152 672,164 C712,174 742,138 798,128 C850,119 884,146 930,160 C972,172 1002,152 1050,142 C1098,133 1130,158 1178,166 C1222,173 1250,142 1302,132 C1350,123 1388,148 1440,152 L1440,190 C1400,196 1370,190 1330,194 C1280,200 1240,190 1190,193 C1140,196 1100,202 1050,198 C1000,194 960,190 910,194 C860,198 820,202 770,198 C720,194 680,190 630,194 C580,198 540,202 490,198 C440,194 400,190 350,194 C300,198 260,202 210,197 C160,192 120,190 70,194 C40,196 20,194 0,192 Z'

const SNOW_HIGHLIGHTS = [
  'M52,156 C72,158 84,164 90,176',
  'M258,150 C284,154 298,162 304,176',
  'M498,154 C524,156 540,164 546,178',
  'M744,146 C774,148 794,158 802,176',
  'M1002,158 C1026,160 1042,168 1048,180',
  'M1252,148 C1278,152 1292,160 1298,174',
]

const SNOW_DOTS = [
  { cx: 150, cy: 170, r: 2.2 },
  { cx: 392, cy: 166, r: 1.8 },
  { cx: 618, cy: 172, r: 2 },
  { cx: 892, cy: 160, r: 2.2 },
  { cx: 1132, cy: 174, r: 1.8 },
  { cx: 1382, cy: 166, r: 2 },
]

const SNOW_SPARKLES = [
  { x: 208, y: 152, scale: 0.8 },
  { x: 704, y: 154, scale: 0.7 },
  { x: 966, y: 166, scale: 0.6 },
  { x: 1216, y: 158, scale: 0.75 },
]

const SNOW_SPARKLE_PATH =
  'M0,-7 C1.2,-2.4 2.4,-1.2 7,0 C2.4,1.2 1.2,2.4 0,7 C-1.2,2.4 -2.4,1.2 -7,0 C-2.4,-1.2 -1.2,-2.4 0,-7 Z'

const SNOW_GRADIENT_DEFS = (
  <>
    <linearGradient id="spBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#eaf3fe" />
      <stop offset="0.55" stopColor="#cfe2f8" />
      <stop offset="1" stopColor="#b6d2ef" />
    </linearGradient>
    <linearGradient id="spMid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="0.5" stopColor="#eef6ff" />
      <stop offset="1" stopColor="#cfe1f6" />
    </linearGradient>
    <linearGradient id="spFront" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="0.58" stopColor="#ffffff" />
      <stop offset="0.84" stopColor="#eef5fe" />
      <stop offset="1" stopColor="#d9e7f8" />
    </linearGradient>
    <filter id="spBlur" x="-20" y="160" width="1480" height="80" filterUnits="userSpaceOnUse">
      <feGaussianBlur stdDeviation="5" />
    </filter>
    <filter id="spSoft" x="-20" y="100" width="1480" height="120" filterUnits="userSpaceOnUse">
      <feGaussianBlur stdDeviation="2.2" />
    </filter>
  </>
)

function SnowDetails() {
  return (
    <>
      <g
        fill="none"
        stroke="#b3cde9"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.6"
        filter="url(#spSoft)"
      >
        {SNOW_HIGHLIGHTS.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>
      <g fill="#bcd5f1" opacity="0.85">
        {SNOW_DOTS.map((dot) => (
          <circle key={`${dot.cx}-${dot.cy}`} {...dot} />
        ))}
        {SNOW_SPARKLES.map((sparkle) => (
          <path
            key={sparkle.x}
            transform={`translate(${sparkle.x} ${sparkle.y}) scale(${sparkle.scale})`}
            d={SNOW_SPARKLE_PATH}
          />
        ))}
      </g>
    </>
  )
}

function SnowTopArt() {
  return (
    <g id="snow-top-art">
      <path fill="url(#spBack)" d={SNOW_BACK_PATH} />
      <path fill="url(#spMid)" d={SNOW_MID_PATH} />
      <rect x="0" y="186" width="1440" height="34" fill="#eef6ff" />
      <path fill="url(#spFront)" d={SNOW_FRONT_PATH} />
      <SnowDetails />
    </g>
  )
}

function SnowPileArt({ id }: { id: string }) {
  return (
    <g id={id}>
      <path fill="url(#spBack)" d={SNOW_BACK_PATH} />
      <path fill="url(#spMid)" d={SNOW_MID_PATH} />
      <path fill="#097742" d={SNOW_GREEN_BASE_PATH} />
      <path fill="#02301c" opacity="0.55" filter="url(#spBlur)" d={SNOW_SHADOW_PATH} />
      <path fill="url(#spFront)" d={SNOW_FRONT_PATH} />
      <SnowDetails />
    </g>
  )
}

export function SnowArtDefs() {
  return (
    <svg
      width="0"
      height="0"
      className="pointer-events-none absolute overflow-hidden"
      aria-hidden="true"
      focusable="false"
    >
      <defs>{SNOW_GRADIENT_DEFS}</defs>
      <SnowTopArt />
      <SnowPileArt id="snow-pile-art" />
      <SnowPileArt id="snow-pile-art-gallery" />
    </svg>
  )
}

type SnowDriftVariant = 'top' | 'pile' | 'gallery'

const snowDriftArt: Record<SnowDriftVariant, string> = {
  top: 'snow-top-art',
  pile: 'snow-pile-art',
  gallery: 'snow-pile-art-gallery',
}

export function SnowDrift({ variant = 'pile' }: { variant?: SnowDriftVariant }) {
  return (
    <div className="snow-band" aria-hidden="true">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" focusable="false">
        <use href={`#${snowDriftArt[variant]}`} />
      </svg>
    </div>
  )
}
