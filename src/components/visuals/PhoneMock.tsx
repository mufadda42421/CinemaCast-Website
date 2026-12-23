import {
  BatteryFull,
  Maximize2,
  Pause,
  Play,
  Signal,
  SkipBack,
  SkipForward,
  Volume2,
  Wifi,
} from "lucide-react";
import { MovieFrame } from "./MovieFrame";

type PhoneMockProps = {
  className?: string;
  /** Full player interface for large mockups. */
  detailed?: boolean;
  idPrefix?: string;
  movieTitle?: string;
};

/** Smartphone mockup with the CinemaCast browser player. */
export function PhoneMock({
  className = "",
  detailed = false,
  idPrefix = "phone",
  movieTitle = "Midnight Meridian",
}: PhoneMockProps) {
  return (
    <div
      className={`relative aspect-[9/19.2] bg-[#04060B] p-[3.2%] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_40px_90px_-24px_rgba(0,0,0,0.95),0_0_70px_-20px_rgba(83,223,255,0.35)] ${className}`}
      style={{ borderRadius: "14% / 6.6%" }}
    >
      {/* Side buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[1.4%] top-[19%] h-[6%] w-[1.3%] rounded-l-md bg-white/25"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[1.4%] top-[28%] h-[9%] w-[1.3%] rounded-l-md bg-white/20"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[1.4%] top-[25%] h-[11%] w-[1.3%] rounded-r-md bg-white/20"
      />

      {/* Screen */}
      <div
        className="relative h-full w-full overflow-hidden bg-[#050912]"
        style={{ borderRadius: "11.5% / 5.4%" }}
      >
        <MovieFrame idPrefix={`${idPrefix}-movie`} className="absolute inset-0 h-full w-full" />

        {/* Shading */}
        <div className="absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

        {/* Dynamic island */}
        <div
          className={`absolute left-1/2 top-[2.3%] z-20 -translate-x-1/2 rounded-full bg-black ${
            detailed ? "h-[3.3%] w-[30%]" : "h-[2.8%] w-[34%]"
          }`}
          aria-hidden="true"
        />

        {/* Status bar */}
        {detailed ? (
          <div className="absolute inset-x-0 top-[2.6%] z-30 flex items-center justify-between px-[8%] text-[10px] font-semibold text-white/90 sm:text-[11px]">
            <span>9:41</span>
            <span className="flex items-center gap-1.5">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <BatteryFull className="h-3.5 w-3.5" />
            </span>
          </div>
        ) : null}

        {/* Connection indicator */}
        <div
          className={`glass-strong absolute left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full font-medium text-white/90 ${
            detailed
              ? "top-[9%] px-3 py-1.5 text-[11px]"
              : "top-[6.5%] px-2 py-[3px] text-[7px]"
          }`}
        >
          <span className={`pulse-dot rounded-full bg-success ${detailed ? "h-1.5 w-1.5" : "h-1 w-1"}`} />
          {detailed ? "Connected · Cinema network" : "Connected"}
        </div>

        {/* Center play state */}
        <div
          className={`absolute left-1/2 top-[43%] z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md ${
            detailed ? "h-16 w-16" : "h-7 w-7"
          }`}
          aria-hidden="true"
        >
          <span
            className={`absolute inset-0 rounded-full border border-accent/40 ${detailed ? "" : ""}`}
            style={{ animation: "cc-ring 2.6s ease-out infinite" }}
          />
          <Play
            className={`translate-x-[6%] fill-white text-white ${detailed ? "h-6 w-6" : "h-3 w-3"}`}
          />
        </div>

        {/* Bottom player panel */}
        <div className={`absolute inset-x-0 bottom-0 z-20 ${detailed ? "px-[7%] pb-[9%]" : "px-[8%] pb-[8%]"}`}>
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p
                className={`truncate font-display font-semibold tracking-[-0.01em] text-white ${
                  detailed ? "text-[19px] leading-tight" : "text-[8px] leading-tight"
                }`}
              >
                {movieTitle}
              </p>
              {detailed ? (
                <p className="mt-0.5 text-[11px] text-white/60">Hall 1 · Local stream</p>
              ) : null}
            </div>
            {detailed ? (
              <span className="shrink-0 rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-white/80">
                1080p
              </span>
            ) : null}
          </div>

          {/* Timeline */}
          <div className={detailed ? "mt-4" : "mt-1.5"}>
            <div className={`relative rounded-full bg-white/20 ${detailed ? "h-1" : "h-[2px]"}`}>
              <div
                className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accent-2 ${
                  detailed ? "w-[62%]" : "w-[58%]"
                }`}
              />
              {detailed ? (
                <span className="absolute left-[62%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgba(83,223,255,0.3)]" />
              ) : null}
            </div>
            {detailed ? (
              <div className="mt-2 flex items-center justify-between text-[10px] tabular-nums text-white/55">
                <span>01:12:45</span>
                <span>01:56:20</span>
              </div>
            ) : null}
          </div>

          {/* Controls */}
          {detailed ? (
            <div className="mt-3 flex items-center justify-between">
              <Volume2 className="h-5 w-5 text-white/70" aria-hidden="true" />
              <SkipBack className="h-6 w-6 fill-white text-white" aria-hidden="true" />
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-night shadow-[0_0_28px_rgba(83,223,255,0.5)]">
                <Pause className="h-6 w-6 fill-night" aria-hidden="true" />
              </span>
              <SkipForward className="h-6 w-6 fill-white text-white" aria-hidden="true" />
              <Maximize2 className="h-5 w-5 text-white/70" aria-hidden="true" />
            </div>
          ) : (
            <div className="mt-1.5 flex items-center justify-between">
              <Pause className="h-2.5 w-2.5 fill-white text-white" aria-hidden="true" />
              <span className="flex items-center gap-2 text-white/60">
                <Volume2 className="h-2.5 w-2.5" aria-hidden="true" />
                <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            </div>
          )}
        </div>

        {/* Home indicator */}
        {detailed ? (
          <div
            className="absolute bottom-[1.8%] left-1/2 z-30 h-[4px] w-[32%] -translate-x-1/2 rounded-full bg-white/50"
            aria-hidden="true"
          />
        ) : null}
      </div>
    </div>
  );
}
