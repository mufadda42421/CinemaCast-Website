"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/visuals/AmbientBackdrop";

const EASE = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  {
    q: "What is CinemaCast?",
    a: "CinemaCast is a Windows desktop application that turns a cinema computer into a private local streaming server. It lets guests continue watching an authorized movie on their own phone through the cinema's local network.",
  },
  {
    q: "How does CinemaCast work?",
    a: "Install CinemaCast on your cinema computer, configure your hall and select an authorized movie file. Start the local streaming server and generate a temporary QR code. Guests scan the code, join the cinema network and watch in their mobile browser.",
  },
  {
    q: "Do guests need to install an app?",
    a: "No. Guests use their phone's web browser. They scan the QR code, connect to the cinema network and start watching. There is nothing to install on the guest's phone.",
  },
  {
    q: "Does CinemaCast work over the internet?",
    a: "No. CinemaCast is designed for local cinema networks. Streaming stays on the cinema's own network and is not intended for remote or off-site viewing.",
  },
  {
    q: "What are the system requirements?",
    a: "CinemaCast runs on 64-bit Windows desktop computers. You also need a cinema local network with Wi-Fi access points, and a computer that can run your movie files and serve the stream to connected viewers.",
  },
  {
    q: "Is CinemaCast free?",
    a: "CinemaCast is a commercial product. Check the download page and the Terms of Use for the current licensing terms before you use it in your cinema.",
  },
  {
    q: "Is CinemaCast open source?",
    a: "No. CinemaCast is proprietary closed-source software.",
  },
  {
    q: "Can I use CinemaCast for any movie?",
    a: "Only for movies you have the right to show and stream. You must hold the appropriate licences and permissions to stream a movie to your customers' personal devices. CinemaCast does not grant those rights.",
  },
  {
    q: "Can CinemaCast prevent screen recording?",
    a: "No. CinemaCast includes local network restrictions, temporary QR credentials, session limits and other controls that reduce unauthorized access. It cannot prevent external screen recording, and no system can make piracy impossible.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(130,117,255,0.08),transparent_70%)]"
      />

      <div className="container-x">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions?{" "}
              <span className="text-gradient">We Have Answers.</span>
            </>
          }
          description="The most common questions about CinemaCast, how it works and what it can and cannot do."
        />

        <div className="mx-auto mt-12 max-w-3xl lg:mt-14">
          <div className="space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              const panelId = `faq-panel-${i}`;
              const buttonId = `faq-button-${i}`;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-accent/25 bg-white/[0.045]"
                      : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14]"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span
                          className={`hidden text-[11px] font-semibold tabular-nums tracking-wider sm:inline ${
                            isOpen ? "text-accent" : "text-white/30"
                          }`}
                          aria-hidden="true"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] font-medium leading-snug text-white sm:text-base">
                          {item.q}
                        </span>
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? "border-accent/40 bg-accent/10 text-accent"
                            : "border-white/10 bg-white/[0.03] text-white/50"
                        }`}
                      >
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="flex"
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </motion.span>
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-mist sm:px-6 sm:pb-6 sm:pl-[3.4rem] sm:text-[15px]">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm text-mist">
            Still have a question?{" "}
            <a href="/#download" className="font-medium text-accent underline-offset-4 hover:underline">
              Download CinemaCast
            </a>{" "}
            and try it in your cinema.
          </p>
        </div>
      </div>
    </section>
  );
}
