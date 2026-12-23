import { Building2, Check, CircleCheck, Clock, Film, QrCode, Router, Server, ShieldCheck } from "lucide-react";
import { PhoneMock } from "./PhoneMock";
import { QrPattern } from "./QrPattern";

/* ---------- Step 01: configuration panel ---------- */

export function SetupVisual() {
  return (
    <div className="bg-grid-fine absolute inset-0 flex items-center justify-center p-4 sm:p-5" aria-hidden="true">
      <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative w-full max-w-[320px] overflow-hidden rounded-xl border border-white/10 bg-[#0A111F]/95 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5">
          <span className="text-[11px] font-semibold text-white/80">Hall configuration</span>
          <span className="pulse-dot rounded-full bg-success/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-success">
            Ready
          </span>
        </div>
        <div className="space-y-2 p-3">
          <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-2">
            <Film className="h-4 w-4 shrink-0 text-accent" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-medium text-white">midnight-meridian.mkv</p>
              <p className="text-[9px] text-mist">Movie file · 1080p</p>
            </div>
            <ShieldCheck className="h-4 w-4 shrink-0 text-success" />
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-2">
            <Building2 className="h-4 w-4 shrink-0 text-accent-2" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-medium text-white">Hall 1 — Main Auditorium</p>
              <p className="text-[9px] text-mist">14 m × 22 m · 180 seats</p>
            </div>
            <Check className="h-4 w-4 shrink-0 text-success" />
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-2">
            <Router className="h-4 w-4 shrink-0 text-accent" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-medium text-white">Cinema local network</p>
              <p className="text-[9px] text-mist">3 access points detected</p>
            </div>
            <span className="relative inline-flex h-4 w-7 shrink-0 items-center rounded-full bg-accent/30">
              <span className="absolute right-0.5 h-3 w-3 rounded-full bg-accent shadow-[0_0_10px_rgba(83,223,255,0.8)]" />
            </span>
          </div>
        </div>
        <div className="px-3 pb-3">
          <div className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent/90 to-accent-2/90 py-2 text-[11px] font-semibold text-night">
            <CircleCheck className="h-3.5 w-3.5" /> Movie authorized for this hall
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Step 02: QR generation ---------- */

export function GenerateVisual() {
  return (
    <div className="bg-grid-fine absolute inset-0 flex items-center justify-center p-4 sm:p-5" aria-hidden="true">
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent-2/15 blur-3xl" />
      <div className="relative flex w-full max-w-[320px] items-center gap-4 rounded-xl border border-white/10 bg-[#0A111F]/95 p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
        <div className="relative shrink-0">
          <span className="pulse-dot absolute -inset-2 rounded-2xl border border-accent/25" />
          <div className="relative overflow-hidden rounded-xl bg-[#EAF5FF] p-2.5 shadow-[0_0_40px_-8px_rgba(83,223,255,0.55)]">
            <QrPattern className="h-[92px] w-[92px]" seed={37} animate />
            <span className="qr-sweep" />
          </div>
        </div>
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-accent">
            <QrCode className="h-2.5 w-2.5" /> New session
          </span>
          <p className="mt-2 text-[13px] font-semibold leading-tight text-white">
            Temporary QR code generated
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[10px] text-mist">
            <Server className="h-3 w-3 text-success" /> Local server: Online
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[10px] text-mist">
            <Clock className="h-3 w-3 text-accent" /> Session limit: 24:00
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Step 03: mobile viewing ---------- */

export function WatchVisual() {
  return (
    <div className="bg-grid-fine absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(83,223,255,0.28),transparent_65%)] blur-2xl" />
      <div className="animate-float-soft absolute top-5 h-[250px] sm:h-[268px]">
        <PhoneMock idPrefix="step-phone" className="h-full w-auto" movieTitle="Midnight Meridian" />
      </div>
      <div className="glass-strong absolute left-3 top-4 hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium text-white/85 sm:flex">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-success" /> Mobile browser
      </div>
      <div className="glass-strong absolute bottom-4 right-3 hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium text-white/85 sm:flex">
        No app install
      </div>
    </div>
  );
}
