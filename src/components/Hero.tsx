"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { Particles } from "@/components/visuals/Particles";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { WindowsIcon } from "@/components/icons/WindowsIcon";
import { APP_VERSION } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

const line: Variants = {
  hidden: { opacity: 0, y: "110%" },
  show: { opacity: 1, y: "0%", transition: { duration: 0.95, ease: EASE } },
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      {/* Cinematic backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(125%_85%_at_50%_-12%,rgba(20,40,76,0.95)_0%,rgba(9,16,32,0.9)_38%,rgba(5,7,13,1)_72%)]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <div className="animate-drift absolute -left-[14%] top-[-12%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(83,223,255,0.2),transparent_65%)] blur-2xl" />
        <div className="animate-drift absolute right-[-14%] top-[12%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(130,117,255,0.22),transparent_65%)] blur-2xl [animation-delay:-8s]" />
        <div className="animate-drift absolute bottom-[-30%] left-[26%] h-[460px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(83,223,255,0.1),transparent_65%)] blur-3xl [animation-delay:-15s]" />
        <Particles count={20} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 xl:gap-10">
        {/* Copy */}
        <motion.div
          className="relative z-10 text-center lg:text-left"
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <motion.div variants={item} className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="signal-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-white/85">
                INTRODUCING CINEMACAST
              </span>
            </span>
          </motion.div>

          <h1 className="mx-auto mt-6 max-w-[13ch] font-display text-[2.65rem] font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-6xl sm:leading-[1.02] lg:mx-0 xl:text-[4.5rem]">
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block">
                Take the Cinema
              </motion.span>
            </span>
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block">
                Experience
              </motion.span>
            </span>
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <motion.span variants={line} className="text-gradient block drop-shadow-[0_0_28px_rgba(83,223,255,0.25)]">
                Beyond the Screen.
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg lg:mx-0"
          >
            Meet CinemaCast — a private cinema streaming solution that lets guests continue
            watching authorized movies on their phones while they&apos;re away from their seats.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <DownloadButton size="lg" />
            <a href="#features" className="btn-secondary px-7 py-4 text-[0.98rem]">
              Explore Features
              <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-mist lg:justify-start"
          >
            <WindowsIcon className="h-3.5 w-3.5 text-white/60" />
            <span>Windows Desktop Application</span>
            <span className="text-white/20" aria-hidden="true">
              •
            </span>
            <span>Version {APP_VERSION}</span>
          </motion.p>
        </motion.div>

        {/* Product visual */}
        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
