import type { ReactNode } from "react";
import {
  Maximize2,
  Play,
  Server,
  ShieldCheck,
  Smartphone,
  Wifi,
} from "lucide-react";
import { QrPattern } from "./QrPattern";

function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-[108px] overflow-hidden rounded-xl border border-white/[0.06] bg-[#070C16]/90 ${className}`}
    >
      {children}
    </div>
  );
}

/* 01 — Local Streaming Server */
export function ServerVisual() {
  return (
    <Shell className="flex items-center justify-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_50%,rgba(83,223,255,0.12),transparent_70%)]" />
      <div className="relative flex w-[80%] max-w-[340px] flex-col gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-[7px]"
          >
            <Server className="h-3 w-3 shrink-0 text-accent/80" />
            <span
              className="h-1 rounded-full bg-white/10"
              style={{ width: `${58 - i * 12}%` }}
            />
            <span className="ml-auto flex shrink-0 gap-1.5">
              <span
                className="pulse-dot h-1.5 w-1.5 rounded-full bg-success"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <span
                className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
                style={{ animationDelay: `${i * 0.35 + 0.18}s` }}
              />
            </span>
          </div>
        ))}
      </div>
      <Wifi className="absolute right-4 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-accent sm:block" />
    </Shell>
  );
}

/* 02 — Dynamic QR Generation */
export function QrVisual() {
  return (
    <Shell className="flex items-center justify-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_50%,rgba(83,223,255,0.14),transparent_70%)]" />
      <span className="pulse-dot absolute left-4 top-3 rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[9px] font-medium text-white/55">
        Temporary
      </span>
      <span className="glass absolute bottom-3 right-4 rounded-md px-2 py-0.5 text-[9px] font-medium text-success">
        24:00
      </span>
      <div className="relative overflow-hidden rounded-lg bg-[#EAF5FF] p-1.5 shadow-[0_0_34px_-6px_rgba(83,223,255,0.6)]">
        <QrPattern className="h-[72px] w-[72px]" seed={31} animate />
        <span className="qr-sweep" />
      </div>
    </Shell>
  );
}

/* 03 — Mobile Browser Player */
export function PlayerVisual() {
  return (
    <Shell className="flex items-center justify-center px-4">
      <div className="relative w-full max-w-[300px] rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="h-1 w-20 rounded-full bg-white/10" />
          <Smartphone className="ml-auto h-3 w-3 text-white/35" />
        </div>
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-night">
            <Play className="h-3 w-3 translate-x-[1px] fill-night" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="relative h-1 overflow-hidden rounded-full bg-white/10">
              <span
                className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-accent to-accent-2"
                style={{ animation: "cc-progress 5s ease-in-out infinite alternate" }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[9px] tabular-nums text-white/40">
              <span>01:12:45</span>
              <span>01:56:20</span>
            </div>
          </div>
          <Maximize2 className="h-3 w-3 shrink-0 text-white/40" />
        </div>
      </div>
    </Shell>
  );
}

/* 04 — Cinema Configuration */
export function ConfigVisual() {
  const rows = [
    { label: "Hall width", w: "62%" },
    { label: "Capacity", w: "44%" },
    { label: "Access points", w: "76%" },
  ];
  return (
    <Shell className="flex flex-col justify-center gap-3 px-3.5">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-2">
          <span className="w-[58px] shrink-0 truncate text-[9px] text-white/45">{r.label}</span>
          <span className="relative h-1 flex-1 rounded-full bg-white/10">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent/70 to-accent-2/80"
              style={{ width: r.w }}
            />
            <span
              className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_rgba(83,223,255,0.85)]"
              style={{ left: r.w }}
            />
          </span>
        </div>
      ))}
    </Shell>
  );
}

/* 05 — Security Center */
export function SecurityVisual() {
  return (
    <Shell className="flex items-center justify-center">
      <div className="relative flex h-[72px] w-[72px] items-center justify-center">
        <span className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-accent/35" />
        <span className="absolute inset-2 rounded-full border border-white/[0.07]" />
        <span className="signal-ring absolute inset-0 rounded-full border border-accent/40" />
        <ShieldCheck className="relative h-7 w-7 text-accent" />
      </div>
      <span className="glass absolute left-3 top-3 rounded-full px-2 py-0.5 text-[9px] font-medium text-success">
        Protected
      </span>
      <span className="glass absolute bottom-3 right-3 rounded-full px-2 py-0.5 text-[9px] font-medium text-white/60">
        Local only
      </span>
    </Shell>
  );
}

/* 06 — Viewer Management */
export function ViewersVisual() {
  return (
    <Shell className="flex flex-col justify-center gap-1.5 px-3.5">
      {["Viewer 01", "Viewer 02", "Viewer 03"].map((v, i) => (
        <div
          key={v}
          className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-[6px]"
        >
          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15">
            <Smartphone className="h-2.5 w-2.5 text-accent" />
          </span>
          <span className="text-[10px] font-medium text-white/75">{v}</span>
          <span className="ml-auto text-[9px] tabular-nums text-white/35">
            {(4.2 - i * 0.6).toFixed(1)} Mbps
          </span>
          <span
            className="pulse-dot h-1.5 w-1.5 rounded-full bg-success"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        </div>
      ))}
    </Shell>
  );
}

/* 07 — Network Monitoring */
export function NetworkVisual() {
  return (
    <Shell>
      <svg
        viewBox="0 0 260 96"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="fv-net-fill" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#53DFFF" stopOpacity="0.32" />
            <stop offset="1" stopColor="#53DFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fv-net-line" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#53DFFF" />
            <stop offset="1" stopColor="#8275FF" />
          </linearGradient>
        </defs>
        {[30, 52, 74].map((y) => (
          <line key={y} x1="0" x2="260" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />
        ))}
        <path
          d="M0 76 C 22 72 32 56 52 60 S 82 80 104 66 S 134 36 158 44 S 190 64 212 46 S 244 26 260 30 V96 H0 Z"
          fill="url(#fv-net-fill)"
        />
        <path
          d="M0 76 C 22 72 32 56 52 60 S 82 80 104 66 S 134 36 158 44 S 190 64 212 46 S 244 26 260 30"
          stroke="url(#fv-net-line)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="257" cy="31" r="2.6" fill="#53DFFF" />
      </svg>
      <span className="absolute left-3.5 top-3 flex items-center gap-1.5 text-[9px] font-medium text-success">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-success" />
        Network healthy
      </span>
    </Shell>
  );
}

/* 08 — Analytics */
export function AnalyticsVisual() {
  const bars = [38, 62, 46, 78, 56, 88, 68];
  return (
    <Shell className="px-4 pb-3.5 pt-7">
      <span className="absolute left-3.5 top-3 text-[9px] font-medium text-white/40">
        Streaming activity
      </span>
      <div className="flex h-full items-end gap-1.5 sm:gap-2">
        {bars.map((h, i) => (
          <span key={i} className="relative flex h-full flex-1 items-end justify-center">
            <span
              className="bar-pulse w-full max-w-[26px] rounded-t-md bg-gradient-to-t from-accent/20 to-accent"
              style={{
                height: `${h}%`,
                animationDelay: `${i * 0.18}s`,
                animationDuration: `${2 + (i % 3) * 0.35}s`,
              }}
            />
          </span>
        ))}
      </div>
    </Shell>
  );
}

/* 09 — Multiple Hall Support */
export function HallsVisual() {
  return (
    <Shell className="flex items-center justify-center gap-2 px-3.5">
      {["Hall 1", "Hall 2", "Hall 3"].map((h, i) => (
        <div
          key={h}
          className={`flex h-[70px] flex-1 max-w-[110px] flex-col justify-between rounded-lg border p-2 ${
            i === 0
              ? "border-accent/35 bg-accent/[0.07] shadow-[0_0_24px_-8px_rgba(83,223,255,0.6)]"
              : "border-white/[0.07] bg-white/[0.025]"
          }`}
        >
          <span className={`h-1 w-2/3 rounded-full ${i === 0 ? "bg-accent/80" : "bg-white/20"}`} />
          <span className="flex items-end justify-between">
            <span className="flex gap-0.5">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className={`h-1 w-1 rounded-full ${i === 0 ? "bg-white/50" : "bg-white/20"}`}
                />
              ))}
            </span>
            <Wifi className={`h-3 w-3 ${i === 0 ? "text-accent" : "text-white/30"}`} />
          </span>
          <span className="text-[9px] font-medium text-white/55">{h}</span>
        </div>
      ))}
    </Shell>
  );
}
