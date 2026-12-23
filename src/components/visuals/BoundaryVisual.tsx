/**
 * Security illustration: a local network boundary with the CinemaCast server in
 * the center, authorized phones inside the boundary, and outside devices blocked
 * at the edge. Illustrative only.
 */

const CENTER = { x: 280, y: 280 };
const R_BOUNDARY = 190;
const R_AUTH = 126;
const R_OUT = 240;

const AUTHORIZED = [
  { x: 280, y: 154 },
  { x: 177, y: 208 },
  { x: 383, y: 208 },
  { x: 177, y: 352 },
  { x: 383, y: 352 },
];

const BLOCKED = [
  { x: 62.5, y: 178.6 },
  { x: 463.8, y: 125.7 },
  { x: 417.7, y: 476.6 },
];

/** Point on the boundary (r = R_BOUNDARY) in the direction of a blocked device. */
function boundaryPoint(p: { x: number; y: number }) {
  const dx = p.x - CENTER.x;
  const dy = p.y - CENTER.y;
  const len = Math.hypot(dx, dy);
  return { x: CENTER.x + (dx / len) * R_BOUNDARY, y: CENTER.y + (dy / len) * R_BOUNDARY };
}

function PhoneGlyph({
  x,
  y,
  tone = "cyan",
}: {
  x: number;
  y: number;
  tone?: "cyan" | "green" | "blocked";
}) {
  const stroke =
    tone === "green" ? "#39D9A0" : tone === "blocked" ? "rgba(255,255,255,0.28)" : "#53DFFF";
  const fill =
    tone === "green"
      ? "rgba(57,217,160,0.12)"
      : tone === "blocked"
        ? "rgba(255,255,255,0.03)"
        : "rgba(83,223,255,0.1)";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-15}
        y={-24}
        width={30}
        height={48}
        rx={7}
        fill={fill}
        stroke={stroke}
        strokeOpacity={tone === "blocked" ? 0.4 : 0.75}
        strokeWidth={1.4}
      />
      <rect
        x={-10.5}
        y={-18}
        width={21}
        height={32}
        rx={3}
        fill="rgba(5,9,18,0.65)"
        stroke={stroke}
        strokeOpacity={0.25}
      />
      <circle cx={0} cy={19} r={1.6} fill={stroke} fillOpacity={0.8} />
      {tone === "blocked" ? (
        <>
          <line x1={-6} y1={-6} x2={6} y2={6} stroke="#FF8A9A" strokeWidth={2} strokeLinecap="round" />
          <line x1={6} y1={-6} x2={-6} y2={6} stroke="#FF8A9A" strokeWidth={2} strokeLinecap="round" />
        </>
      ) : (
        <circle cx={0} cy={-2} r={4.2} fill={stroke} fillOpacity={0.25} stroke={stroke} strokeWidth={1.2} />
      )}
    </g>
  );
}

export function BoundaryVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#080D18] p-3 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] sm:p-6"
    >
      <div className="bg-grid-fine mask-radial pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(83,223,255,0.12),transparent_68%)] blur-2xl" />

      <svg viewBox="0 0 560 560" className="relative mx-auto w-full max-w-[520px]" fill="none">
        <defs>
          <linearGradient id="sec-core" x1="228" y1="252" x2="332" y2="308" gradientUnits="userSpaceOnUse">
            <stop stopColor="#53DFFF" />
            <stop offset="1" stopColor="#8275FF" />
          </linearGradient>
          <radialGradient id="sec-inside" cx="50%" cy="50%" r="50%">
            <stop stopColor="#53DFFF" stopOpacity="0.14" />
            <stop offset="0.7" stopColor="#53DFFF" stopOpacity="0.04" />
            <stop offset="1" stopColor="#53DFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Inside of the boundary */}
        <circle cx={CENTER.x} cy={CENTER.y} r={R_BOUNDARY} fill="url(#sec-inside)" />

        {/* Rotating dashed boundary */}
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={R_BOUNDARY}
          stroke="#53DFFF"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeDasharray="5 9"
          className="animate-spin-slow"
        />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={R_BOUNDARY + 14}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />

        {/* Links from server to authorized devices */}
        {AUTHORIZED.map((p, i) => (
          <line
            key={`link-${i}`}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={p.x}
            y2={p.y}
            stroke="#53DFFF"
            strokeOpacity="0.5"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            strokeLinecap="round"
            className="dash-flow"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        ))}

        {/* Links to blocked devices, stopped at the boundary */}
        {BLOCKED.map((p, i) => {
          const b = boundaryPoint(p);
          return (
            <g key={`blocked-${i}`}>
              <line
                x1={CENTER.x}
                y1={CENTER.y}
                x2={b.x}
                y2={b.y}
                stroke="#FF8A9A"
                strokeOpacity="0.4"
                strokeWidth="1.3"
                strokeDasharray="3 6"
                strokeLinecap="round"
              />
              <line
                x1={b.x}
                y1={b.y}
                x2={p.x}
                y2={p.y}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.2"
                strokeDasharray="2 6"
              />
              {/* Blocked gate on the boundary */}
              <g transform={`translate(${b.x} ${b.y})`}>
                <circle r="11" fill="#0B1220" stroke="#FF8A9A" strokeOpacity="0.7" strokeWidth="1.4" />
                <line x1="-4" y1="-4" x2="4" y2="4" stroke="#FF8A9A" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="4" y1="-4" x2="-4" y2="4" stroke="#FF8A9A" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            </g>
          );
        })}

        {/* Center server node */}
        <g>
          <circle
            cx={CENTER.x}
            cy={CENTER.y}
            r="64"
            stroke="#53DFFF"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            className="signal-ring"
          />
          <circle cx={CENTER.x} cy={CENTER.y} r="50" fill="#0A111F" stroke="url(#sec-core)" strokeWidth="1.6" />
          <rect
            x={CENTER.x - 15}
            y={CENTER.y - 22}
            width="30"
            height="12"
            rx="3"
            fill="#53DFFF"
            fillOpacity="0.18"
            stroke="#53DFFF"
            strokeOpacity="0.7"
          />
          <rect
            x={CENTER.x - 15}
            y={CENTER.y - 6}
            width="30"
            height="12"
            rx="3"
            fill="#53DFFF"
            fillOpacity="0.18"
            stroke="#53DFFF"
            strokeOpacity="0.7"
          />
          <circle cx={CENTER.x - 9} cy={CENTER.y - 16} r="1.8" fill="#39D9A0" />
          <circle cx={CENTER.x - 9} cy={CENTER.y} r="1.8" fill="#39D9A0" />
          <text
            x={CENTER.x}
            y={CENTER.y + 26}
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.14em"
            fill="rgba(255,255,255,0.7)"
          >
            CINEMACAST
          </text>
          <text
            x={CENTER.x}
            y={CENTER.y + 39}
            textAnchor="middle"
            fontSize="8.5"
            letterSpacing="0.1em"
            fill="rgba(161,173,191,0.8)"
          >
            LOCAL SERVER
          </text>
        </g>

        {/* Authorized devices inside the boundary */}
        {AUTHORIZED.map((p, i) => (
          <g key={`auth-${i}`}>
            <circle
              cx={p.x}
              cy={p.y}
              r="28"
              stroke="#39D9A0"
              strokeOpacity="0.22"
              strokeWidth="1"
              className="pulse-dot"
              style={{ animationDelay: `${i * 0.45}s` }}
            />
            <PhoneGlyph x={p.x} y={p.y} tone={i % 2 === 0 ? "green" : "cyan"} />
          </g>
        ))}

        {/* Blocked devices outside the boundary */}
        {BLOCKED.map((p, i) => (
          <PhoneGlyph key={`out-${i}`} x={p.x} y={p.y} tone="blocked" />
        ))}

        {/* Region labels */}
        <text
          x={CENTER.x}
          y="30"
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.2em"
          fill="rgba(255,255,255,0.32)"
        >
          OUTSIDE THE NETWORK
        </text>
        <text
          x={CENTER.x}
          y="540"
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.2em"
          fill="rgba(57,217,160,0.75)"
        >
          AUTHORIZED LOCAL NETWORK
        </text>
      </svg>

      {/* Legend */}
      <div className="relative mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-1 text-[11px] text-mist">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-success" />
          Authorized devices
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF8A9A]" />
          Blocked outside the boundary
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-px w-5 border-t border-dashed border-accent/70" />
          Local streaming link
        </span>
      </div>
    </div>
  );
}
