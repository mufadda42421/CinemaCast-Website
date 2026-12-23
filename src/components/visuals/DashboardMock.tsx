import {
  Activity,
  Building2,
  ChartColumn,
  Clock,
  LayoutGrid,
  QrCode,
  Radio,
  Server,
  Settings,
  ShieldCheck,
  Smartphone,
  Users,
  Wifi,
} from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { MovieFrame } from "./MovieFrame";
import { QrPattern } from "./QrPattern";

const NAV = [
  { label: "Dashboard", icon: LayoutGrid, active: true },
  { label: "Streaming", icon: Radio, active: false },
  { label: "QR Access", icon: QrCode, active: false },
  { label: "Viewers", icon: Users, active: false },
  { label: "Network", icon: Activity, active: false },
  { label: "Halls", icon: Building2, active: false },
  { label: "Security", icon: ShieldCheck, active: false },
  { label: "Analytics", icon: ChartColumn, active: false },
];

const STATS = [
  {
    label: "Streaming server",
    value: "Online",
    sub: "Local network",
    icon: Server,
    tone: "success",
    pulse: true,
  },
  {
    label: "Connected viewers",
    value: "12",
    sub: "4 devices",
    icon: Users,
    tone: "default",
    pulse: false,
  },
  {
    label: "Bandwidth",
    value: "18.4 Mbps",
    sub: "Live usage",
    icon: Activity,
    tone: "default",
    pulse: false,
  },
  {
    label: "Active sessions",
    value: "1",
    sub: "Hall 1 · 24:00 left",
    icon: Radio,
    tone: "default",
    pulse: false,
  },
];

const VIEWERS = [
  { name: "Viewer 01", device: "Android · Chrome", rate: "4.2 Mbps" },
  { name: "Viewer 02", device: "iPhone · Safari", rate: "3.6 Mbps" },
  { name: "Viewer 03", device: "Android · Chrome", rate: "2.9 Mbps" },
  { name: "Viewer 04", device: "iPhone · Safari", rate: "2.4 Mbps" },
];

/**
 * Illustrative CinemaCast desktop dashboard. This is a design mockup drawn in
 * HTML and SVG, not a screenshot of the installed application.
 */
export function DashboardMock() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#070C16] text-left shadow-[0_60px_140px_-40px_rgba(0,0,0,0.95),0_0_100px_-40px_rgba(83,223,255,0.4)]"
      aria-hidden="true"
    >
      {/* Window bar */}
      <div className="flex items-center gap-2.5 border-b border-white/[0.06] bg-[#0A101C] px-3.5 py-2.5 sm:px-4">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/70" />
        </span>
        <span className="ml-1.5 flex items-center gap-1.5">
          <LogoMark className="h-5 w-5" idPrefix="dash-logo" />
          <span className="font-display text-[12px] font-semibold tracking-wide text-white/85">
            CinemaCast
          </span>
        </span>
        <span className="hidden rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 text-[10px] text-mist sm:inline">
          Hall 1 — Main Auditorium
        </span>
        <span className="ml-auto flex items-center gap-1.5 whitespace-nowrap rounded-full bg-success/10 px-2.5 py-0.5 text-[10px] font-semibold text-success">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-success" /> Session active
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-[56px] shrink-0 flex-col border-r border-white/[0.06] bg-[#080D18] p-2 md:flex lg:w-[196px] lg:p-3">
          <div className="flex flex-col gap-0.5">
            {NAV.map((n) => (
              <span
                key={n.label}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] font-medium lg:px-3 ${
                  n.active
                    ? "bg-accent/10 text-accent shadow-[inset_0_0_0_1px_rgba(83,223,255,0.18)]"
                    : "text-white/45"
                }`}
              >
                <n.icon className="h-4 w-4 shrink-0" />
                <span className="hidden lg:inline">{n.label}</span>
              </span>
            ))}
          </div>
          <div className="mt-auto hidden flex-col gap-0.5 pt-4 lg:flex">
            <span className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-medium text-white/45">
              <Settings className="h-4 w-4" /> Settings
            </span>
            <div className="mt-2 flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-[10px] font-bold text-night">
                OP
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[11px] font-medium text-white/80">
                  Operator
                </span>
                <span className="block text-[10px] text-mist">Hall 1</span>
              </span>
            </div>
          </div>
        </aside>

        {/* Main area */}
        <div className="min-w-0 flex-1 bg-[radial-gradient(80%_60%_at_80%_0%,rgba(83,223,255,0.06),transparent_60%)] p-3 sm:p-4 lg:p-5">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white sm:text-base">
                Dashboard
              </p>
              <p className="text-[11px] text-mist">Hall 1 — Main Auditorium</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[11px] font-medium text-white/75">
              <Wifi className="h-3.5 w-3.5 text-accent" /> Cinema local network
            </span>
          </div>

          {/* Statistics */}
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[10px] font-medium uppercase tracking-wider text-white/40">
                    {s.label}
                  </span>
                  <s.icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      s.tone === "success" ? "text-success" : "text-accent/70"
                    }`}
                  />
                </div>
                <p
                  className={`mt-1.5 flex items-center gap-1.5 font-display text-lg font-semibold tracking-[-0.01em] sm:text-xl ${
                    s.tone === "success" ? "text-success" : "text-white"
                  }`}
                >
                  {s.pulse ? <span className="pulse-dot h-2 w-2 rounded-full bg-success" /> : null}
                  {s.value}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-mist">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Row 1: current movie + QR generator */}
          <div className="mt-3 grid gap-3 lg:grid-cols-12">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-white/85">Current movie</p>
                <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
                  <ShieldCheck className="h-3 w-3" /> Authorized
                </span>
              </div>
              <div className="mt-2.5 flex gap-3">
                <div className="relative aspect-video w-[46%] shrink-0 overflow-hidden rounded-lg sm:w-[42%]">
                  <MovieFrame idPrefix="dash-movie" className="absolute inset-0 h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-1.5 left-1.5 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/85">
                    Now playing
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
                    Midnight Meridian
                  </p>
                  <p className="mt-0.5 text-[11px] text-mist">Authorized movie file · 1080p</p>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[58%] rounded-full bg-gradient-to-r from-accent to-accent-2" />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-white/45">
                    <span>01:12:45</span>
                    <span>02:04:10</span>
                  </div>
                  <div className="mt-3 hidden flex-wrap items-center gap-2 sm:flex">
                    <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10px] text-white/60">
                      Hall 1
                    </span>
                    <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10px] text-white/60">
                      Stream: Online
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-white/85">QR access generator</p>
                <span className="pulse-dot rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                  Active
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-3.5">
                <div className="relative shrink-0 overflow-hidden rounded-lg bg-[#EAF5FF] p-2">
                  <QrPattern className="h-[84px] w-[84px]" seed={41} />
                  <span className="qr-sweep" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-white/85">Temporary QR code</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[10px] text-mist">
                    <Clock className="h-3 w-3 shrink-0 text-accent" /> Expires in 24:00
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[10px] text-mist">
                    <Users className="h-3 w-3 shrink-0 text-accent" /> Viewer limits: Enabled
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-accent to-accent-2 px-2.5 py-1.5 text-[10px] font-semibold text-night">
                    <QrCode className="h-3 w-3" /> Generate new code
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: connected viewers + network monitoring */}
          <div className="mt-3 grid gap-3 lg:grid-cols-12">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-white/85">Connected viewers</p>
                <span className="rounded-full bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-white/60">
                  12 active
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                {VIEWERS.map((v, i) => (
                  <div
                    key={v.name}
                    className="flex items-center gap-2.5 rounded-lg border border-white/[0.05] bg-white/[0.02] px-2.5 py-2"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <Smartphone className="h-3 w-3 text-accent" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11px] font-medium text-white/85">
                        {v.name}
                      </span>
                      <span className="block truncate text-[10px] text-mist">{v.device}</span>
                    </span>
                    <span className="hidden text-[10px] tabular-nums text-white/45 sm:inline">
                      {v.rate}
                    </span>
                    <span
                      className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-success"
                      style={{ animationDelay: `${i * 0.35}s` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-white/85">Network monitoring</p>
                <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-success" /> Stable
                </span>
              </div>
              <div className="relative mt-2.5 h-[94px] overflow-hidden rounded-lg border border-white/[0.05] bg-[#060B14] p-2">
                <svg
                  viewBox="0 0 260 78"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="dash-net-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#53DFFF" stopOpacity="0.3" />
                      <stop offset="1" stopColor="#53DFFF" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="dash-net-line"
                      x1="0"
                      y1="0"
                      x2="260"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#53DFFF" />
                      <stop offset="1" stopColor="#8275FF" />
                    </linearGradient>
                  </defs>
                  {[20, 40, 60].map((y) => (
                    <line key={y} x1="0" x2="260" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />
                  ))}
                  <path
                    d="M0 60 C 24 56 34 40 56 44 S 86 64 108 52 S 138 24 160 32 S 192 52 214 36 S 246 16 260 20 V78 H0 Z"
                    fill="url(#dash-net-fill)"
                  />
                  <path
                    d="M0 60 C 24 56 34 40 56 44 S 86 64 108 52 S 138 24 160 32 S 192 52 214 36 S 246 16 260 20"
                    stroke="url(#dash-net-line)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {[
                  ["Latency", "4 ms"],
                  ["Packet loss", "0%"],
                  ["Signal", "Good"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-white/[0.05] bg-white/[0.02] px-2.5 py-2"
                  >
                    <p className="truncate text-[9px] font-medium uppercase tracking-wider text-white/40">
                      {label}
                    </p>
                    <p className="mt-0.5 text-[12px] font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
