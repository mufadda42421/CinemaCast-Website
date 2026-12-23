"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ScanLine, Smartphone, Wifi } from "lucide-react";
import { PhoneMock } from "@/components/visuals/PhoneMock";
import { SectionHeading } from "@/components/visuals/AmbientBackdrop";
import { Reveal } from "@/components/motion/Reveal";

const POINTS = [
  {
    icon: ScanLine,
    title: "Scan",
    text: "Open the camera and scan the temporary QR code shown in your hall.",
  },
  {
    icon: Wifi,
    title: "Connect",
    text: "Your phone joins the cinema's local network and the player opens.",
  },
  {
    icon: Smartphone,
    title: "Watch",
    text: "Continue watching in the mobile browser. No app install is needed.",
  },
];

export function MobileShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [26, 0, -26]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -6]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -30]);

  return (
    <section id="mobile" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_25%_50%,rgba(130,117,255,0.1),transparent_70%),radial-gradient(45%_45%_at_85%_30%,rgba(83,223,255,0.08),transparent_70%)]"
      />

      <div className="container-x">
        <SectionHeading
          eyebrow="Mobile Experience"
          title={
            <>
              Your Phone Becomes the{" "}
              <span className="text-gradient">Second Screen.</span>
            </>
          }
          description="No extra app. No complicated setup. Just scan, connect and continue watching."
        />

        <div className="mt-14 grid items-center gap-14 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Phone visual with scroll-driven tilt */}
          <div
            ref={ref}
            className="relative flex justify-center"
            style={{ perspective: reduce ? undefined : 1600 }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[460px] w-[460px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(83,223,255,0.2),rgba(130,117,255,0.12)_45%,transparent_70%)] blur-3xl"
            />

            <motion.div
              style={reduce ? undefined : { rotateY, rotateX, y, transformStyle: "preserve-3d" }}
              className="relative"
            >
              <div className="animate-float-soft relative">
                <PhoneMock
                  detailed
                  idPrefix="showcase-phone"
                  className="w-[248px] sm:w-[290px] lg:w-[318px]"
                />
              </div>

              {/* Floating chips */}
              <div className="glass-strong animate-float-soft absolute -left-4 top-[16%] hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-white/90 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] sm:flex lg:-left-14">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-success" />
                Browser playback
              </div>
              <div className="glass-strong animate-float-soft absolute -right-4 bottom-[18%] hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-white/90 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] [animation-delay:-2.5s] sm:flex lg:-right-12">
                <Smartphone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                No app install
              </div>
            </motion.div>
          </div>

          {/* Points */}
          <div>
            <div className="space-y-3.5">
              {POINTS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.1} y={22}>
                  <div className="card-hover group flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-4 sm:p-5">
                    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
                      <span className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-night text-[9px] font-semibold text-accent ring-1 ring-accent/35">
                        {i + 1}
                      </span>
                      <p.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-white">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-mist">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.32} y={18}>
              <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-xs leading-relaxed text-mist">
                <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                Playback works in the phone&apos;s web browser. CinemaCast is not offered as a
                mobile app.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
