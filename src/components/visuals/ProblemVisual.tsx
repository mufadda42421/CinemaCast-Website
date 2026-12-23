"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Clock } from "lucide-react";
import { PhoneMock } from "./PhoneMock";
import { QrPattern } from "./QrPattern";

const EASE = [0.22, 1, 0.36, 1] as const;

function SeatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="17" y="8" width="30" height="29" rx="8" />
      <rect x="9" y="27" width="8" height="17" rx="4" />
      <rect x="47" y="27" width="8" height="17" rx="4" />
      <rect x="16" y="36" width="32" height="10" rx="4.5" />
      <path d="M20 46v10M44 46v10" />
    </svg>
  );
}

/**
 * Story illustration for the problem section: a guest leaves a cinema seat,
 * scans a QR code and keeps watching on a phone.
 */
export function ProblemVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#080D18] p-4 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] sm:p-7">
      <div className="bg-grid-fine mask-radial pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent-2/10 blur-3xl" />

      <div className="relative aspect-[5/4] w-full" aria-hidden="true">
        {/* Connectors */}
        <svg viewBox="0 0 500 400" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          <defs>
            <linearGradient id="problem-line" x1="0" y1="0" x2="500" y2="400" gradientUnits="userSpaceOnUse">
              <stop stopColor="#53DFFF" stopOpacity="0.25" />
              <stop offset="0.5" stopColor="#53DFFF" />
              <stop offset="1" stopColor="#8275FF" />
            </linearGradient>
          </defs>
          <path
            d="M212 92 C 250 150 190 170 150 214"
            stroke="url(#problem-line)"
            strokeWidth="1.5"
            strokeDasharray="5 7"
            strokeLinecap="round"
            className="dash-flow"
          />
          <path
            d="M236 300 C 290 350 350 320 384 250"
            stroke="url(#problem-line)"
            strokeWidth="1.5"
            strokeDasharray="5 7"
            strokeLinecap="round"
            className="dash-flow"
          />
          <circle cx="212" cy="92" r="3" fill="#53DFFF" className="pulse-dot" />
          <circle cx="150" cy="214" r="3" fill="#53DFFF" className="pulse-dot" />
          <circle cx="236" cy="300" r="3" fill="#53DFFF" className="pulse-dot" />
          <circle cx="384" cy="250" r="3.4" fill="#39D9A0" className="pulse-dot" />
        </svg>

        {/* Cinema seats */}
        <motion.div
          className="absolute left-0 top-0 w-[56%]"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="flex items-end gap-2 sm:gap-4">
            <SeatIcon className="h-16 w-16 text-white/25 sm:h-20 sm:w-20" />
            <div className="relative">
              <span className="absolute -inset-4 rounded-full bg-accent/15 blur-xl" />
              <span className="pulse-dot absolute -inset-1 rounded-2xl border border-accent/30" />
              <SeatIcon className="relative h-20 w-20 text-accent drop-shadow-[0_0_14px_rgba(83,223,255,0.45)] sm:h-24 sm:w-24" />
            </div>
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
            Hall 1 · Row F
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/80">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            Guest stepped out
          </p>
        </motion.div>

        {/* QR card */}
        <motion.div
          className="absolute bottom-[16%] left-0 w-[46%] max-w-[210px]"
          initial={reduce ? false : { opacity: 0, y: 20, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
        >
          <div className="glass flex items-center gap-3 rounded-2xl p-2.5 sm:p-3">
            <div className="relative shrink-0 overflow-hidden rounded-lg bg-[#EAF5FF] p-1.5">
              <QrPattern className="h-11 w-11 sm:h-14 sm:w-14" seed={23} animate />
              <span className="qr-sweep" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold leading-tight text-white sm:text-xs">
                Scan to continue
              </p>
              <p className="mt-1 flex items-center gap-1 text-[10px] text-mist">
                <Clock className="h-2.5 w-2.5" /> Temporary access
              </p>
            </div>
          </div>
        </motion.div>

        {/* Phone */}
        <motion.div
          className="absolute bottom-0 right-[2%] w-[27%]"
          initial={reduce ? false : { opacity: 0, y: 30, rotate: 8 }}
          whileInView={{ opacity: 1, y: 0, rotate: 4 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <PhoneMock idPrefix="problem-phone" />
          </motion.div>
        </motion.div>

        {/* Small chip near phone */}
        <motion.p
          className="glass absolute right-0 top-[2%] rounded-full px-2.5 py-1 text-[10px] font-medium text-white/85 sm:text-[11px]"
          initial={reduce ? false : { opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-success align-middle" />
          Watching in browser
        </motion.p>
      </div>
    </div>
  );
}
