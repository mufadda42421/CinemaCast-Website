type MovieFrameProps = {
  className?: string;
  idPrefix?: string;
};

function pseudo(i: number, seed: number) {
  const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

const STARS: [number, number, number][] = [
  [38, 30, 0.5],
  [96, 58, 0.35],
  [158, 24, 0.55],
  [214, 46, 0.3],
  [286, 28, 0.5],
  [342, 62, 0.35],
  [398, 34, 0.5],
  [448, 18, 0.45],
  [64, 82, 0.28],
  [424, 88, 0.3],
  [182, 72, 0.25],
  [330, 96, 0.22],
];

/**
 * Original illustrated "film still" used as the movie preview inside the
 * product mockups: a rain-soaked night street with a lone figure. Drawn in SVG
 * so it stays sharp at any size and adds no image requests.
 */
export function MovieFrame({ className = "", idPrefix = "mf" }: MovieFrameProps) {
  const id = (name: string) => `${idPrefix}-${name}`;

  const windows: { x: number; y: number; warm: boolean; o: number }[] = [];
  for (let x = 10; x < 472; x += 9) {
    for (let row = 0; row < 3; row++) {
      const r = pseudo(x * 0.37 + row * 3.1, 9);
      if (r > 0.66) {
        windows.push({
          x,
          y: 152 + row * 9.6,
          warm: r > 0.885,
          o: 0.45 + pseudo(x + row, 3) * 0.45,
        });
      }
    }
  }

  const rain = Array.from({ length: 28 }, (_, i) => ({
    x: pseudo(i, 21) * 520 - 20,
    y: pseudo(i, 22) * 250,
    len: 12 + pseudo(i, 23) * 12,
    o: 0.06 + pseudo(i, 24) * 0.14,
  }));

  return (
    <svg
      viewBox="0 0 480 270"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040A16" />
          <stop offset="0.55" stopColor="#0A1B33" />
          <stop offset="1" stopColor="#16436A" />
        </linearGradient>
        <radialGradient id={id("haze")} cx="250" cy="178" r="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7FE7FF" stopOpacity="0.55" />
          <stop offset="0.4" stopColor="#3D8BFF" stopOpacity="0.16" />
          <stop offset="1" stopColor="#3D8BFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("haze2")} cx="70" cy="110" r="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8275FF" stopOpacity="0.38" />
          <stop offset="1" stopColor="#8275FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("street")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E2540" />
          <stop offset="0.35" stopColor="#081426" />
          <stop offset="1" stopColor="#03060C" />
        </linearGradient>
        <radialGradient id={id("streetglow")}>
          <stop offset="0" stopColor="#53DFFF" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#3D8BFF" stopOpacity="0.14" />
          <stop offset="1" stopColor="#3D8BFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("flare")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#53DFFF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#CFF6FF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#53DFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("refl")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FE7FF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#7FE7FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("reflv")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9C8CFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#9C8CFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("vig")} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#02040A" stopOpacity="0" />
          <stop offset="1" stopColor="#02040A" stopOpacity="0.85" />
        </radialGradient>
        <filter id={id("blur")} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Sky */}
      <rect width="480" height="270" fill={`url(#${id("sky")})`} />
      {STARS.map(([cx, cy, o], i) => (
        <circle key={i} cx={cx} cy={cy} r={0.8} fill="#FFFFFF" opacity={o} />
      ))}
      <rect width="480" height="196" fill={`url(#${id("haze2")})`} />
      <rect width="480" height="196" fill={`url(#${id("haze")})`} />

      {/* Far skyline */}
      <path
        d="M0 182V120H16V100H34V126H56V90H78V118H96V104H120V132H142V96H166V122H188V108H210V134H236V88H258V116H282V100H304V128H328V94H352V120H374V106H398V132H420V102H444V124H462V112H480V182Z"
        fill="#0C2036"
        opacity="0.9"
      />
      {/* Mid skyline */}
      <path
        d="M0 182V146H18V132H40V152H58V126H84V148H102V118H126V142H146V130H170V156H190V124H214V150H236V112H262V144H284V128H306V152H326V120H352V146H372V134H396V158H418V128H444V148H464V138H480V182Z"
        fill="#050B16"
      />
      {windows.map((w, i) => (
        <rect
          key={i}
          x={w.x}
          y={w.y}
          width="3"
          height="4"
          rx="0.5"
          fill={w.warm ? "#FFC978" : "#8FE6FF"}
          opacity={w.o}
        />
      ))}

      {/* Street */}
      <rect y="180" width="480" height="90" fill={`url(#${id("street")})`} />
      <ellipse cx="240" cy="184" rx="200" ry="22" fill={`url(#${id("streetglow")})`} />
      <rect x="91" y="184" width="14" height="76" rx="7" fill={`url(#${id("refl")})`} opacity="0.45" />
      <rect x="358" y="184" width="17" height="80" rx="8" fill={`url(#${id("reflv")})`} opacity="0.45" />
      <rect x="224" y="184" width="10" height="72" rx="5" fill={`url(#${id("refl")})`} opacity="0.5" />
      <rect x="244" y="184" width="15" height="84" rx="7" fill={`url(#${id("refl")})`} opacity="0.45" />
      <rect x="266" y="184" width="8" height="64" rx="4" fill={`url(#${id("reflv")})`} opacity="0.4" />
      <path d="M240 180 L-30 270 M240 180 L510 270" stroke="#7FE7FF" strokeOpacity="0.13" />
      <path d="M0 208 L240 180 L480 208" stroke="#9FC7E8" strokeOpacity="0.12" fill="none" />

      {/* Neon signs */}
      <rect
        x="89"
        y="127"
        width="16"
        height="7"
        rx="3"
        fill="#53DFFF"
        opacity="0.9"
        filter={`url(#${id("blur")})`}
      />
      <rect x="92" y="129.5" width="10" height="2" rx="1" fill="#D6F8FF" />
      <rect
        x="360"
        y="130"
        width="14"
        height="7"
        rx="3"
        fill="#8275FF"
        opacity="0.9"
        filter={`url(#${id("blur")})`}
      />
      <rect x="362.5" y="132.5" width="9" height="2" rx="1" fill="#E4DFFF" />
      <circle cx="151" cy="146" r="5" fill="#FFC978" opacity="0.8" filter={`url(#${id("blur")})`} />
      <circle cx="151" cy="146" r="1.6" fill="#FFE6BD" />

      {/* Horizon light + anamorphic flare */}
      <circle cx="240" cy="174" r="15" fill="#BFF4FF" opacity="0.75" filter={`url(#${id("blur")})`} />
      <circle cx="240" cy="174" r="3" fill="#F2FDFF" />
      <ellipse cx="240" cy="174" rx="175" ry="1.8" fill={`url(#${id("flare")})`} opacity="0.8" />
      <ellipse cx="240" cy="174" rx="235" ry="0.9" fill={`url(#${id("flare")})`} opacity="0.4" />

      {/* Figure */}
      <ellipse cx="247" cy="219" rx="34" ry="5" fill="#01030A" opacity="0.7" />
      <rect x="236" y="219" width="22" height="34" rx="11" fill={`url(#${id("refl")})`} opacity="0.2" />
      <rect x="244.5" y="152" width="5" height="14" fill="#02050B" />
      <circle cx="247" cy="148" r="6.4" fill="#02050B" />
      <path
        d="M233 217 C233 198 235 180 239 169 L246 165 L248 165 L255 169 C259 180 261 198 261 217 Z"
        fill="#02050B"
      />
      <path d="M246.6 217 L247 200 L248.4 217 Z" fill="#081120" />
      <path
        d="M255 169 C259 180 261 198 261 217"
        stroke="#7FE7FF"
        strokeOpacity="0.55"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        d="M250.6 142.5 A6.4 6.4 0 0 1 253.3 149"
        stroke="#7FE7FF"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Rain */}
      <g stroke="#BFE9FF" strokeWidth="0.8" strokeLinecap="round">
        {rain.map((r, i) => (
          <line
            key={i}
            x1={r.x}
            y1={r.y}
            x2={r.x - 4}
            y2={r.y + r.len}
            strokeOpacity={r.o}
          />
        ))}
      </g>

      {/* Vignette */}
      <rect width="480" height="270" fill={`url(#${id("vig")})`} />
    </svg>
  );
}
