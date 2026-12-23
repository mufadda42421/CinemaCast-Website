import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { ProblemSection } from "@/components/ProblemSection";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { DesktopShowcase } from "@/components/DesktopShowcase";
import { MobileShowcase } from "@/components/MobileShowcase";
import { SecuritySection } from "@/components/SecuritySection";
import { NetworkConfig } from "@/components/NetworkConfig";
import { DownloadSection } from "@/components/DownloadSection";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-night"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Highlights />
        <ProblemSection />
        <HowItWorks />
        <Features />
        <DesktopShowcase />
        <MobileShowcase />
        <SecuritySection />
        <NetworkConfig />
        <DownloadSection />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
