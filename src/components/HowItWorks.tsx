import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/visuals/AmbientBackdrop";
import { GenerateVisual, SetupVisual, WatchVisual } from "@/components/visuals/StepVisuals";
import type { ReactNode } from "react";

type Step = {
  index: string;
  label: string;
  title: string;
  text: string;
  visual: ReactNode;
};

const STEPS: Step[] = [
  {
    index: "01",
    label: "Set Up",
    title: "Set Up Your Hall",
    text: "Install CinemaCast on your cinema computer, configure your hall and select an authorized movie file.",
    visual: <SetupVisual />,
  },
  {
    index: "02",
    label: "Generate",
    title: "Generate a QR Code",
    text: "Start your local streaming server and generate a temporary QR code.",
    visual: <GenerateVisual />,
  },
  {
    index: "03",
    label: "Watch",
    title: "Watch in the Browser",
    text: "Guests scan the QR code, connect through the cinema network and watch through their mobile browser.",
    visual: <WatchVisual />,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-white/[0.06] bg-night-2/40 py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(83,223,255,0.08),transparent_70%)]"
      />
      <div className="bg-grid mask-fade-y pointer-events-none absolute inset-0 -z-10 opacity-40" />

      <div className="container-x">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <>
              Three Simple Steps.{" "}
              <span className="text-gradient">One Seamless Experience.</span>
            </>
          }
          description="From installation to the first scan, CinemaCast is built to be ready before the opening credits."
        />

        <Stagger
          className="relative mt-14 grid gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-6 xl:gap-7"
          stagger={0.16}
          amount={0.1}
        >
          {STEPS.map((step, i) => (
            <StaggerItem key={step.index} className="relative h-full">
              <article className="card-hover group relative flex h-full flex-col rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-5 sm:p-6">
                {/* Header row */}
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-3">
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-night text-[11px] font-semibold text-accent shadow-[0_0_22px_-4px_rgba(83,223,255,0.65)]">
                      {step.index}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
                      Step {step.index}
                    </span>
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {step.label}
                  </span>
                </div>

                {/* Visual */}
                <div className="relative mt-5 h-[236px] overflow-hidden rounded-2xl border border-white/[0.06] bg-[#070C16] transition-colors duration-500 group-hover:border-accent/20 sm:h-[252px]">
                  {step.visual}
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist sm:text-[15px]">
                  {step.text}
                </p>

                {/* Connector to the next step */}
                {i < STEPS.length - 1 ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-8 left-[35px] h-8 w-px bg-gradient-to-b from-accent/70 to-accent-2/20 lg:hidden"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-[26px] top-[43px] hidden h-px w-[26px] bg-gradient-to-r from-accent/70 to-accent-2/60 lg:block xl:-right-[30px] xl:w-[30px]"
                    />
                    <span
                      aria-hidden="true"
                      className="pulse-dot absolute -right-[30px] top-[40px] hidden h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(83,223,255,0.9)] lg:block xl:-right-[34px]"
                    />
                  </>
                ) : null}
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
