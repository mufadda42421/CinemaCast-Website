/**
 * Network configuration illustration: a cinema hall with three Wi-Fi access
 * points, expanding coverage rings and connected phones. Illustrative only.
 */

type AccessPoint = { x: number; y: number };
type PhoneSpot = { x: number; y: number; ap: number };

const APS: AccessPoint[] = [
  { x: 140, y: 150 },
  { x: 280, y: 150 },
  { x: 420, y: 150 },
];

const PHONES: PhoneSpot[] = [
  { x: 96, y: 288, ap: 0 },
  { x: 184, y: 288, ap: 0 },
  { x: 236, y: 288, ap: 1 },
  { x: 324, y: 288, ap: 1 },
  { x: 376, y: 288, ap: 2 },
  { x: 464, y: 288, ap: 2 },
];

function WifiGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#53DFFF" strokeWidth="1.6" strokeLinecap="round" fill="none">
      <path d="M-8 -3 a 12 12 0 0 1 16 0" />
      <path d="M-5 0.5 a 7.5 7.5 0 0 1 10 0" />
      <circle cx="0" cy="4" r="1.6" fill="#53DFFF" stroke="none" />
    </g>
  );
}

function HallPhone({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-13}
        y={-21}
        width={26}
        height={42}
        rx={6}
        fill="#0A111F"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.3"
      />
      <rect
        x={-9}
        y={-16}
        width={18}
        height={28}
        rx={2.5}
        fill="rgba(83,223,255,0.14)"
        stroke="rgba(83,223,255,0.4)"
        strokeWidth="0.8"
      />
      <circle cx={0} cy={16.5} r={1.4} fill="rgba(255,255,255,0.45)" />
    </g>
  );
}

export function HallNetworkVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#080D18] p-3 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] sm:p-6"
    >
      <div className="bg-grid-fine mask-radial pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />

      <svg viewBox="0 0 560 400" className="relative w-full" fill="none">
        <defs>
          <linearGradient id="hall-screen" x1="200" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#53DFFF" />
            <stop offset="1" stopColor="#8275FF" />
          </linearGradient>
          <radialGradient id="hall-cover" cx="50%" cy="50%" r="50%">
            <stop stopColor="#53DFFF" stopOpacity="0.2" />
            <stop offset="0.65" stopColor="#53DFFF" stopOpacity="0.06" />
            <stop offset="1" stopColor="#53DFFF" stopOpacity="0" />
          </radialGradient>
          <clipPath id="hall-clip">
            <rect x="36" y="22" width="488" height="352" rx="30" />
          </clipPath>
        </defs>

        {/* Hall outline */}
        <rect
          x="36"
          y="22"
          width="488"
          height="352"
          rx="30"
          fill="rgba(255,255,255,0.015)"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.4"
        />

        <g clipPath="url(#hall-clip)">
          {/* Screen */}
          <rect x="200" y="40" width="160" height="9" rx="4.5" fill="url(#hall-screen)" />
          <rect
            x="186"
            y="58"
            width="188"
            height="3"
            rx="1.5"
            fill="rgba(83,223,255,0.18)"
          />
          <text
            x="280"
            y="80"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="0.24em"
            fill="rgba(255,255,255,0.35)"
          >
            SCREEN
          </text>

          {/* Coverage circles for each access point */}
          {APS.map((ap, i) => (
            <g key={`cover-${i}`}>
              <circle cx={ap.x} cy={ap.y} r="98" fill="url(#hall-cover)" />
              <circle
                cx={ap.x}
                cy={ap.y}
                r="98"
                stroke="#53DFFF"
                strokeOpacity="0.28"
                strokeWidth="1.1"
                strokeDasharray="4 7"
              />
              <circle
                cx={ap.x}
                cy={ap.y}
                r="92"
                stroke="#53DFFF"
                strokeOpacity="0.4"
                strokeWidth="1.1"
                className="signal-ring"
                style={{ animationDelay: `${i * 0.7}s` }}
              />
            </g>
          ))}

          {/* Dotted links from access points to phones */}
          {PHONES.map((p, i) => {
            const ap = APS[p.ap];
            return (
              <line
                key={`link-${i}`}
                x1={ap.x}
                y1={ap.y + 16}
                x2={p.x}
                y2={p.y - 22}
                stroke="#53DFFF"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="3 6"
                strokeLinecap="round"
                className="dash-flow"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            );
          })}

          {/* Phones */}
          {PHONES.map((p, i) => (
            <HallPhone key={`phone-${i}`} x={p.x} y={p.y} />
          ))}

          {/* Access points */}
          {APS.map((ap, i) => (
            <g key={`ap-${i}`}>
              <circle cx={ap.x} cy={ap.y} r="24" fill="#0A111F" stroke="#53DFFF" strokeOpacity="0.55" strokeWidth="1.4" />
              <circle cx={ap.x} cy={ap.y} r="18" fill="rgba(83,223,255,0.1)" />
              <WifiGlyph x={ap.x} y={ap.y - 2} />
              <circle cx={ap.x} cy={ap.y + 26} r="2.4" fill="#39D9A0" className="pulse-dot" style={{ animationDelay: `${i * 0.35}s` }} />
              <text
                x={ap.x}
                y={ap.y + 44}
                textAnchor="middle"
                fontSize="9"
                fontWeight="600"
                fill="rgba(255,255,255,0.55)"
              >
                AP {i + 1}
              </text>
            </g>
          ))}

          {/* Access point labels at the bottom of the hall */}
          <text
            x="280"
            y="358"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="0.2em"
            fill="rgba(255,255,255,0.3)"
          >
            3 ACCESS POINTS · 6 ACTIVE PHONES
          </text>
        </g>
      </svg>

      {/* Legend */}
      <div className="relative mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-1 text-[11px] text-mist">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Access point
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-success" />
          Online
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-full border border-dashed border-accent/60" />
          Estimated coverage
        </span>
      </div>
    </div>
  );
}
