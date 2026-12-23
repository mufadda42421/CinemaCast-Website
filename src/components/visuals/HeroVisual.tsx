"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, Clock, LayoutGrid, QrCode, Radio, Server, Smartphone, Users, Wifi } from "lucide-react";
import { MovieFrame } from "./MovieFrame";
import { PhoneMock } from "./PhoneMock";
import { QrPattern } from "./QrPattern";

const EASE = [0.22, 1, 0.36, 1] as const;

const SIDEBAR = [
  { label: "Dashboard", icon: LayoutGrid, active: true },
  { label: "Streaming", icon: Radio, active: false },
  { label: "QR Access", icon: QrCode, active: false },
  { label: "Viewers", icon: Users, active: false },
  { label: "Network", icon: Activity, active: false },
];

/**
 * Hero product illustration: a floating CinemaCast desktop dashboard, a QR
 * access panel and a smartphone playing the stream, linked by animated lines.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[620px]" aria-hidden="true">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -inset-[14%] -z-10">
        <div className="animate-glow absolute left-[10%] top-[18%] h-[55%] w-[55%] rounded-full bg-[radial-gradient(circle,rgba(83,223,255,0.3),transparent_65%)] blur-3xl" />
        <div className="animate-glow absolute bottom-[2%] right-[2%] h-[55%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(130,117,255,0.3),transparent_65%)] blur-3xl [animation-delay:-2s]" />
      </div>

      <div className="relative aspect-[10/9] w-full">
        {/* Connection lines */}
        <svg
          viewBox="0 0 600 540"
          className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="hero-line-a" x1="0" y1="0" x2="600" y2="540" gradientUnits="userSpaceOnUse">
              <stop stopColor="#53DFFF" stopOpacity="0.25" />
              <stop offset="0.5" stopColor="#53DFFF" />
              <stop offset="1" stopColor="#8275FF" />
            </linearGradient>
            <linearGradient id="hero-line-b" x1="0" y1="540" x2="600" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#53DFFF" stopOpacity="0.3" />
              <stop offset="0.6" stopColor="#7DB8FF" />
              <stop offset="1" stopColor="#8275FF" />
            </linearGradient>
          </defs>
          <path
            d="M168 352 C 168 402 112 410 104 466"
            stroke="url(#hero-line-a)"
            strokeWidth="1.6"
            strokeDasharray="5 7"
            strokeLinecap="round"
            className="dash-flow"
          />
          <path
            d="M208 502 C 300 538 412 524 474 448"
            stroke="url(#hero-line-b)"
            strokeWidth="1.6"
            strokeDasharray="5 7"
            strokeLinecap="round"
            className="dash-flow"
          />
          <path
            d="M438 62 C 504 20 560 54 544 146"
            stroke="url(#hero-line-b)"
            strokeWidth="1.6"
            strokeDasharray="5 7"
            strokeLinecap="round"
            className="dash-flow"
          />
          <circle cx="168" cy="352" r="3" fill="#53DFFF" className="pulse-dot" />
          <circle cx="208" cy="502" r="3" fill="#53DFFF" className="pulse-dot" />
          <circle cx="438" cy="62" r="3" fill="#53DFFF" className="pulse-dot" />
          <circle cx="474" cy="448" r="3.4" fill="#39D9A0" className="pulse-dot" />
          <circle cx="544" cy="146" r="3.4" fill="#39D9A0" className="pulse-dot" />
        </svg>

        {/* Desktop dashboard */}
        <motion.div
          className="absolute left-0 top-[9%] z-10 w-[78%]"
          initial={reduce ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="[transform:perspective(1400px)_rotateY(-6deg)_rotateX(3deg)]"
          >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A111F]/95 shadow-[0_40px_90px_-25px_rgba(0,0,0,0.85),0_0_70px_-24px_rgba(83,223,255,0.45)] backdrop-blur-md">
              {/* Title bar */}
              <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.025] px-3 py-2">
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </span>
                <span className="ml-1.5 truncate text-[9px] font-medium tracking-wide text-white/50">
                  CinemaCast — Hall 1
                </span>
                <span className="ml-auto flex items-center gap-1 rounded-full bg-success/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-success">
                  <span className="pulse-dot h-1 w-1 rounded-full bg-success" /> Live
                </span>
              </div>

              <div className="flex">
                {/* Sidebar */}
                <div className="hidden w-[68px] shrink-0 flex-col gap-1 border-r border-white/[0.06] bg-[#080D18] p-2 sm:flex">
                  {SIDEBAR.map((item) => (
                    <span
                      key={item.label}
                      className={`flex items-center gap-1.5 rounded-md px-1.5 py-[5px] text-[8px] font-medium ${
                        item.active ? "bg-accent/10 text-accent" : "text-white/40"
                      }`}
                    >
                      <item.icon className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                  ))}
                </div>

                {/* Main */}
                <div className="min-w-0 flex-1 p-2.5">
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { label: "Server", value: "Online", icon: Server, tone: "text-success" },
                      { label: "Viewers", value: "12", icon: Users, tone: "text-white" },
                      { label: "Bandwidth", value: "18.4 Mbps", icon: Activity, tone: "text-white" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-1.5"
                      >
                        <div className="flex items-center gap-1 text-[7px] font-medium uppercase tracking-wider text-white/40">
                          <s.icon className="h-2 w-2" />
                          <span className="truncate">{s.label}</span>
                        </div>
                        <p className={`mt-0.5 truncate text-[10px] font-semibold ${s.tone}`}>
                          {s.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-1.5 grid grid-cols-[1.5fr_1fr] gap-1.5">
                    {/* Now playing */}
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-1.5">
                      <div className="relative aspect-[16/8] overflow-hidden rounded-md">
                        <MovieFrame idPrefix="hero-movie" className="absolute inset-0 h-full w-full" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                        <span className="absolute left-1.5 top-1.5 rounded bg-black/50 px-1 py-px text-[7px] font-semibold uppercase tracking-wider text-white/80">
                          Now playing
                        </span>
                        <span className="absolute inset-x-1.5 bottom-1.5 block h-[3px] overflow-hidden rounded-full bg-white/25">
                          <span className="block h-full w-[58%] rounded-full bg-gradient-to-r from-accent to-accent-2" />
                        </span>
                      </div>
                      <p className="mt-1.5 truncate text-[9px] font-semibold text-white">
                        Midnight Meridian
                      </p>
                      <p className="text-[8px] text-mist">Authorized · Hall 1</p>
                    </div>

                    {/* Viewers */}
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-1.5">
                      <p className="text-[7px] font-semibold uppercase tracking-wider text-white/40">
                        Connected viewers
                      </p>
                      <div className="mt-1.5 space-y-1.5">
                        {["Phone 01", "Phone 02", "Phone 03"].map((v, i) => (
                          <div key={v} className="flex items-center gap-1">
                            <Smartphone className="h-2 w-2 shrink-0 text-accent/70" />
                            <span className="truncate text-[7px] text-white/60">{v}</span>
                            <span
                              className="pulse-dot ml-auto h-1 w-1 rounded-full bg-success"
                              style={{ animationDelay: `${i * 0.4}s` }}
                            />
                          </div>
                        ))}
                        <p className="pt-0.5 text-[7px] text-accent">+ 9 more</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* QR access panel */}
        <motion.div
          className="absolute bottom-[1%] left-[1%] z-20 w-[37%] max-w-[224px]"
          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="glass flex items-center gap-3 rounded-2xl p-2.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] sm:pr-4"
          >
            <div className="relative shrink-0 overflow-hidden rounded-lg bg-[#EAF5FF] p-1.5">
              <QrPattern className="h-10 w-10 sm:h-12 sm:w-12" seed={12} />
              <span className="qr-sweep" />
            </div>
            <div className="hidden min-w-0 sm:block">
              <p className="text-[11px] font-semibold leading-tight text-white">Scan to watch</p>
              <p className="mt-0.5 text-[9px] leading-tight text-mist">Temporary QR access</p>
              <p className="mt-1.5 flex items-center gap-1 text-[9px] font-medium text-success">
                <Clock className="h-2.5 w-2.5" /> Session 24:00
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Smartphone */}
        <motion.div
          className="absolute right-0 top-[27%] z-20 w-[24%]"
          initial={reduce ? false : { opacity: 0, y: 30, rotate: 6 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          >
            <PhoneMock idPrefix="hero-phone" />
          </motion.div>
        </motion.div>

        {/* Floating indicators */}
        <motion.div
          className="glass absolute left-[3%] top-[1%] z-30 hidden items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-medium text-white/85 shadow-lg sm:flex"
          initial={reduce ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95, ease: EASE }}
        >
          <Wifi className="h-3 w-3 text-accent" /> Local Network
        </motion.div>
        <motion.div
          className="glass absolute right-0 top-[16%] z-30 flex items-center gap-2 rounded-full px-2.5 py-1.5 text-[9px] font-medium text-white/85 shadow-lg sm:px-3 sm:text-[10px]"
          initial={reduce ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: EASE }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="signal-ring absolute inline-flex h-full w-full rounded-full bg-success" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Viewer Connected
        </motion.div>
      </div>
    </div>
  );
}
