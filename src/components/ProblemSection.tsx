import { Reveal } from "@/components/motion/Reveal";
import { ProblemVisual } from "@/components/visuals/ProblemVisual";

export function ProblemSection() {
  return (
    <section id="problem" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_15%_40%,rgba(130,117,255,0.08),transparent_70%)]"
      />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-gradient-to-r from-transparent to-accent" aria-hidden="true" />
              The Problem
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              Don&apos;t Miss a Moment.{" "}
              <span className="text-gradient">Even Away From Your Seat.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-base leading-relaxed text-mist sm:text-lg">
              Sometimes cinema guests need to step away during a movie.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
              CinemaCast gives cinemas a way to offer authorized temporary viewing on guests&apos;
              personal smartphones through their local cinema network.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/85">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
                A short break. The same story.
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/85">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-success" />
                Authorized movies only
              </span>
            </div>
          </Reveal>
        </div>

        {/* Illustration */}
        <Reveal delay={0.12} y={36}>
          <ProblemVisual />
        </Reveal>
      </div>
    </section>
  );
}
