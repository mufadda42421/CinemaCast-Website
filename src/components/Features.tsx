import type { ComponentType } from "react";
import {
  Activity,
  Building2,
  ChartColumn,
  MonitorSmartphone,
  QrCode,
  Server,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/visuals/AmbientBackdrop";
import {
  AnalyticsVisual,
  ConfigVisual,
  HallsVisual,
  NetworkVisual,
  PlayerVisual,
  QrVisual,
  SecurityVisual,
  ServerVisual,
  ViewersVisual,
} from "@/components/visuals/FeatureVisuals";

type Feature = {
  num: string;
  title: string;
  text: string;
  icon: ComponentType<{ className?: string }>;
  visual: ComponentType;
  span: string;
};

const FEATURES: Feature[] = [
  {
    num: "01",
    title: "Local Streaming Server",
    text: "Turn your cinema computer into a private local streaming server.",
    icon: Server,
    visual: ServerVisual,
    span: "sm:col-span-2 lg:col-span-7",
  },
  {
    num: "02",
    title: "Dynamic QR Generation",
    text: "Generate temporary QR access codes for convenient guest access.",
    icon: QrCode,
    visual: QrVisual,
    span: "lg:col-span-5",
  },
  {
    num: "03",
    title: "Mobile Browser Player",
    text: "Guests can watch directly in their browser without installing another application.",
    icon: MonitorSmartphone,
    visual: PlayerVisual,
    span: "lg:col-span-5",
  },
  {
    num: "04",
    title: "Cinema Configuration",
    text: "Configure hall dimensions, capacity and network requirements.",
    icon: Settings,
    visual: ConfigVisual,
    span: "lg:col-span-3",
  },
  {
    num: "05",
    title: "Security Center",
    text: "Manage authorized networks, temporary sessions and access restrictions.",
    icon: ShieldCheck,
    visual: SecurityVisual,
    span: "lg:col-span-4",
  },
  {
    num: "06",
    title: "Viewer Management",
    text: "Monitor active sessions and manage connected viewers.",
    icon: Users,
    visual: ViewersVisual,
    span: "lg:col-span-4",
  },
  {
    num: "07",
    title: "Network Monitoring",
    text: "Monitor network connectivity, bandwidth usage and server health.",
    icon: Activity,
    visual: NetworkVisual,
    span: "lg:col-span-4",
  },
  {
    num: "08",
    title: "Analytics",
    text: "Understand streaming activity through useful operational statistics.",
    icon: ChartColumn,
    visual: AnalyticsVisual,
    span: "lg:col-span-4",
  },
  {
    num: "09",
    title: "Multiple Hall Support",
    text: "Configure and manage separate streaming environments for multiple halls.",
    icon: Building2,
    visual: HallsVisual,
    span: "lg:col-span-4",
  },
];

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(130,117,255,0.09),transparent_70%),radial-gradient(50%_40%_at_10%_70%,rgba(83,223,255,0.07),transparent_70%)]"
      />

      <div className="container-x">
        <SectionHeading
          eyebrow="Features"
          title={
            <>
              Everything Your Cinema Needs.{" "}
              <span className="text-gradient">In One Place.</span>
            </>
          }
          description="One desktop application for your streaming server, guest access, viewers, halls and network — designed around how cinemas actually run."
        />

        <Stagger
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5"
          stagger={0.07}
          amount={0.08}
        >
          {FEATURES.map((f) => (
            <StaggerItem key={f.num} className={`h-full ${f.span}`}>
              <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-white/[0.012] p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-white">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
                      Feature {f.num}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.015em] text-white sm:text-xl">
                      {f.title}
                    </h3>
                  </div>
                </div>
                <p className="relative mt-3.5 text-sm leading-relaxed text-mist">{f.text}</p>
                <div className="relative mt-auto pt-5">
                  <f.visual />
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
