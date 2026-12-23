"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { DashboardMock } from "@/components/visuals/DashboardMock";
import { SectionHeading } from "@/components/visuals/AmbientBackdrop";

const PINS = [
  { n: "01", label: "Streaming server status", pos: "left-[18.5%] top-[20.5%]" },
  { n: "02", label: "Current movie", pos: "left-[18.5%] top-[32.5%]" },
  { n: "03", label: "QR generator", pos: "left-[60.5%] top-[32.5%]" },
  { n: "04", label: "Connected viewers", pos: "left-[18.5%] top-[63%]" },
  { n: "05", label: "Network monitoring", pos: "left-[60.5%] top-[63%]" },
];

export function DesktopShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.32"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [13, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.93, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0.35, 1]);

  return (
    <section
      id="desktop"
      className="relative overflow-hidden border-y border-white/[0.06] bg-night-2/40 py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_50%_35%,rgba(83,223,255,0.1),transparent_70%)]"
      />
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0 -z-10 opacity-40" />

      <div className="container-x">
        <SectionHeading
          eyebrow="Desktop Experience"
          title={
            <>
              Powerful Control.{" "}
              <span className="text-gradient">Beautiful Simplicity.</span>
            </>
          }
          description="The CinemaCast desktop app brings your streaming server, QR access, viewers and network into one focused control room."
        />

        <div ref={ref} className="relative mt-14 lg:mt-16" style={{ perspective: reduce ? undefined : 1800 }}>
          {/* Floor glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 bottom-[-12%] top-[20%] -z-10 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(83,223,255,0.2),rgba(130,117,255,0.1)_45%,transparent_70%)] blur-3xl"
          />

          <motion.div
            style={
              reduce ? undefined : { rotateX, scale, y, opacity, transformOrigin: "50% 60%" }
            }
            className="relative"
          >
            <DashboardMock />

            {/* Numbered pins on xl screens */}
            {PINS.map((pin) => (
              <span
                key={pin.n}
                aria-hidden="true"
                className={`absolute z-20 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/60 bg-night/90 text-[10px] font-semibold text-accent shadow-[0_0_20px_-2px_rgba(83,223,255,0.85)] backdrop-blur xl:flex ${pin.pos}`}
              >
                {pin.n}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Legend */}
        <div className="mx-auto mt-9 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {PINS.map((pin) => (
            <span key={pin.n} className="flex items-center gap-2 text-[13px] text-mist">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-[9px] font-semibold text-accent">
                {pin.n}
              </span>
              {pin.label}
            </span>
          ))}
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-white/35">
          Illustrative interface mockup. Actual application screens may differ.
        </p>
      </div>
    </section>
  );
}
