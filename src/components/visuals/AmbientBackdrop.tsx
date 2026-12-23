import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Stagger
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left"} ${className}`}
      amount={0.4}
    >
      <StaggerItem y={18}>
        <span className={`eyebrow ${centered ? "justify-center" : ""}`}>
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-accent" aria-hidden="true" />
          {eyebrow}
          {centered && (
            <span className="h-px w-6 bg-gradient-to-l from-transparent to-accent" aria-hidden="true" />
          )}
        </span>
      </StaggerItem>
      <StaggerItem y={22}>
        <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
          {title}
        </h2>
      </StaggerItem>
      {description && (
        <StaggerItem y={18}>
          <p
            className={`mt-5 text-base leading-relaxed text-mist sm:text-lg ${
              centered ? "mx-auto max-w-2xl" : ""
            }`}
          >
            {description}
          </p>
        </StaggerItem>
      )}
    </Stagger>
  );
}
