import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";

type LegalShellProps = {
  title: string;
  updated?: string;
  children: ReactNode;
};

export function LegalShell({ title, updated = "December 2026", children }: LegalShellProps) {
  return (
    <>
      <header className="border-b border-white/[0.06] bg-night/80 backdrop-blur-xl">
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Logo idPrefix="legal-logo" />
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-mist transition-colors hover:border-accent/40 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </header>

      <main id="main" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_45%_at_50%_0%,rgba(83,223,255,0.09),transparent_70%)]"
        />
        <div className="container-x max-w-3xl py-16 sm:py-20">
          <span className="eyebrow">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-accent" aria-hidden="true" />
            Legal
          </span>
          <h1 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.7rem]">
            {title}
          </h1>
          <p className="mt-3 text-sm text-mist">Last updated: {updated}</p>

          <div className="legal-prose mt-10 space-y-8">{children}</div>

          <div className="hairline mt-14" />
          <p className="mt-6 text-sm text-mist">
            <Link href="/" className="text-accent underline-offset-4 hover:underline">
              Return to the CinemaCast home page
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

type LegalSectionProps = {
  heading: string;
  children: ReactNode;
};

export function LegalSection({ heading, children }: LegalSectionProps) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold tracking-[-0.015em] text-white">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-mist">{children}</div>
    </section>
  );
}
