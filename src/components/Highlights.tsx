import { MonitorSmartphone, QrCode, ShieldCheck, Wifi } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const ITEMS = [
  {
    icon: Wifi,
    title: "Local Network Streaming",
    text: "Streams over the cinema's own local network.",
  },
  {
    icon: QrCode,
    title: "QR-Based Access",
    text: "Guests connect with a quick scan.",
  },
  {
    icon: MonitorSmartphone,
    title: "Browser-Based Viewing",
    text: "No app install on the guest's phone.",
  },
  {
    icon: ShieldCheck,
    title: "Cinema-Focused Security",
    text: "Session controls made for cinema networks.",
  },
];

export function Highlights() {
  return (
    <section
      aria-label="Product highlights"
      className="relative border-y border-white/[0.06] bg-night-2/60"
    >
      <div className="container-x">
        <Stagger className="grid grid-cols-2 lg:grid-cols-4" stagger={0.08} amount={0.3}>
          {ITEMS.map((item) => (
            <StaggerItem
              key={item.title}
              className="group relative border-b border-white/[0.06] px-1 py-7 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:pr-4 [&:nth-child(even)]:pl-4 [&:nth-child(n+3)]:border-b-0 sm:px-5 sm:py-9 lg:border-b-0 lg:border-r lg:px-6 lg:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:pr-6 lg:[&:nth-child(even)]:pl-6 lg:last:border-r-0"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-accent transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:shadow-[0_0_26px_-6px_rgba(83,223,255,0.55)]">
                  <item.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold leading-snug text-white sm:text-[15px]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-mist sm:text-[13px]">
                    {item.text}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
