import { Building2, Check, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { WindowsIcon } from "@/components/icons/WindowsIcon";
import { APP_VERSION } from "@/lib/site";

export function DownloadSection() {
  return (
    <section id="download" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(83,223,255,0.1),transparent_70%)]"
      />

      <div className="container-x">
        <Reveal y={30}>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-[#0D1628] via-[#0A1120] to-[#070C16] px-5 py-12 text-center shadow-[0_50px_120px_-50px_rgba(0,0,0,0.95)] sm:px-10 sm:py-16 lg:py-20">
            {/* Backdrop decoration */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
              <div className="animate-drift absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
              <div className="animate-drift absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-accent-2/20 blur-3xl [animation-delay:-9s]" />
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow justify-center">
                <span className="h-px w-6 bg-gradient-to-r from-transparent to-accent" aria-hidden="true" />
                Download
                <span className="h-px w-6 bg-gradient-to-l from-transparent to-accent" aria-hidden="true" />
              </span>

              <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.7rem] lg:text-[3.1rem]">
                Ready to Bring CinemaCast to{" "}
                <span className="text-gradient">Your Cinema?</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
                Install the CinemaCast desktop application on your cinema computer and start
                your private local streaming network.
              </p>

              <div className="mt-9 flex flex-col items-center gap-4">
                <DownloadButton size="xl" label="Download CinemaCast for Windows" />
                <p className="flex items-center gap-2 text-xs text-mist">
                  <WindowsIcon className="h-3.5 w-3.5 text-white/60" />
                  Designed for Windows desktop computers.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/80">
                  <WindowsIcon className="h-3 w-3 text-accent" />
                  Desktop application
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/80">
                  <Check className="h-3 w-3 text-success" aria-hidden="true" />
                  Version {APP_VERSION}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/80">
                  <Building2 className="h-3 w-3 text-accent-2" aria-hidden="true" />
                  Installer: 64-bit Windows
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/80">
                  <ShieldCheck className="h-3 w-3 text-success" aria-hidden="true" />
                  Proprietary software
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
