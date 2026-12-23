import {
  Clock,
  Eye,
  KeyRound,
  Network,
  ShieldAlert,
  Users,
  WifiOff,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BoundaryVisual } from "@/components/visuals/BoundaryVisual";

const CONTROLS = [
  {
    icon: WifiOff,
    title: "Local network restrictions",
    text: "Access is limited to devices on the cinema's own local network.",
  },
  {
    icon: KeyRound,
    title: "Temporary QR credentials",
    text: "Each QR code is created for a session and is meant to be short-lived.",
  },
  {
    icon: Clock,
    title: "Session expiration",
    text: "Access windows can be limited in time and end when the session ends.",
  },
  {
    icon: Users,
    title: "Viewer limits",
    text: "Set how many viewers can connect at the same time.",
  },
  {
    icon: ShieldAlert,
    title: "Session revocation",
    text: "End a session or disconnect a viewer when you need to.",
  },
  {
    icon: Network,
    title: "Network monitoring",
    text: "Watch connectivity, active viewers and stream health from one place.",
  },
  {
    icon: Eye,
    title: "Optional session-specific watermarking",
    text: "Add a visible session mark where your rights allow it.",
  },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="relative overflow-hidden border-y border-white/[0.06] bg-night-2/40 py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_20%_35%,rgba(83,223,255,0.09),transparent_70%),radial-gradient(45%_45%_at_90%_75%,rgba(130,117,255,0.08),transparent_70%)]"
      />
      <div className="bg-grid mask-fade-y pointer-events-none absolute inset-0 -z-10 opacity-30" />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-gradient-to-r from-transparent to-accent" aria-hidden="true" />
              Security
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              Designed for{" "}
              <span className="text-gradient">Private Cinema Networks.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
              CinemaCast keeps streaming inside the cinema. Access is tied to the local network,
              to a temporary QR session and to limits set by the operator.
            </p>
          </Reveal>

          <Stagger className="mt-8 grid gap-2.5 sm:grid-cols-2" stagger={0.06} amount={0.15}>
            {CONTROLS.map((c) => (
              <StaggerItem key={c.title} y={16}>
                <div className="card-hover group flex h-full items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-accent transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
                    <c.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-snug text-white">{c.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-mist">{c.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Honest limits notice */}
          <Reveal delay={0.12} y={18}>
            <div className="mt-6 rounded-2xl border border-amber-300/20 bg-amber-300/[0.04] p-4 sm:p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-amber-100/90">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                Important to know
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">
                Local network restrictions and session controls reduce unauthorized access, but
                they cannot prevent external screen recording. CinemaCast also cannot make piracy
                impossible.
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">
                Operators must hold the appropriate rights and licences to stream movies to
                customers&apos; personal devices.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Boundary illustration */}
        <Reveal delay={0.1} y={34} className="lg:sticky lg:top-28">
          <BoundaryVisual />
          <p className="mt-4 text-center text-xs leading-relaxed text-white/35">
            Illustrative diagram of a local cinema network.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
