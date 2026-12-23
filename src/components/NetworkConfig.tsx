import { Building2, Gauge, Info, Smartphone, Users, Wifi } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/visuals/AmbientBackdrop";
import { HallNetworkVisual } from "@/components/visuals/HallNetworkVisual";

const INPUTS = [
  { icon: Building2, label: "Hall dimensions", value: "14 m × 22 m" },
  { icon: Users, label: "Hall capacity", value: "180 seats" },
  { icon: Wifi, label: "Wi-Fi access points", value: "3 units" },
  { icon: Smartphone, label: "Expected concurrent viewers", value: "120 devices" },
  { icon: Gauge, label: "Available bandwidth", value: "250 Mbps" },
];

export function NetworkConfig() {
  return (
    <section id="network" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_40%,rgba(83,223,255,0.08),transparent_70%)]"
      />

      <div className="container-x">
        <SectionHeading
          eyebrow="Network Configuration"
          title={
            <>
              Smart Configuration for{" "}
              <span className="text-gradient">Your Cinema.</span>
            </>
          }
          description="Describe your hall and network once. CinemaCast uses those details to plan your local streaming setup around your space."
        />

        <div className="mt-14 grid items-center gap-12 lg:mt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Inputs */}
          <div>
            <Stagger className="space-y-2.5" stagger={0.08} amount={0.2}>
              {INPUTS.map((input) => (
                <StaggerItem key={input.label} y={20}>
                  <div className="card-hover group flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.012] px-4 py-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
                      <input.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">
                        {input.label}
                      </p>
                      <p className="mt-0.5 truncate text-[15px] font-medium text-white">
                        {input.value}
                      </p>
                    </div>
                    <span className="hidden shrink-0 rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-success sm:inline-flex">
                      Set
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.15} y={18}>
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-[13px] leading-relaxed text-mist">
                  These details guide the configuration. Actual Wi-Fi coverage depends on the
                  building, walls and access point placement, and must be measured on site.
                  CinemaCast cannot guarantee coverage from hall dimensions alone.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Hall network illustration */}
          <Reveal delay={0.1} y={34}>
            <HallNetworkVisual />
            <p className="mt-4 text-center text-xs leading-relaxed text-white/35">
              Illustrative planning view. Actual network layout and coverage will differ.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
