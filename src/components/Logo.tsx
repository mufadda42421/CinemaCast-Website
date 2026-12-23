import Link from "next/link";

type LogoMarkProps = {
  className?: string;
  idPrefix?: string;
};

/**
 * CinemaCast mark: a cinema ring (C) around a play symbol, with a cast dot and
 * signal arc in the opening — cinema, streaming and connectivity in one mark.
 */
export function LogoMark({ className = "h-9 w-9", idPrefix = "cc" }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient
          id={`${idPrefix}-mark-grad`}
          x1="6"
          y1="6"
          x2="42"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#53DFFF" />
          <stop offset="1" stopColor="#8275FF" />
        </linearGradient>
        <linearGradient
          id={`${idPrefix}-mark-tile`}
          x1="4"
          y1="2"
          x2="44"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#141E32" />
          <stop offset="1" stopColor="#070C16" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="13"
        fill={`url(#${idPrefix}-mark-tile)`}
        stroke={`url(#${idPrefix}-mark-grad)`}
        strokeOpacity="0.5"
      />
      <path
        d="M32.5 38.72A17 17 0 1 1 32.5 9.28"
        stroke={`url(#${idPrefix}-mark-grad)`}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M20.6 16.9v14.2c0 1 .9 1.6 1.8 1.2l11.8-7.1c.9-.5.9-1.9 0-2.4L22.4 15.7c-.9-.5-1.8.2-1.8 1.2Z"
        fill="#FFFFFF"
      />
      <circle cx="35.4" cy="24" r="2.4" fill="#53DFFF" />
      <path
        d="M38.4 20.2a5.4 5.4 0 0 1 0 7.6"
        stroke="#53DFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  idPrefix?: string;
  href?: string;
};

export function Logo({ className = "", idPrefix = "cc", href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="CinemaCast home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="transition-transform duration-500 ease-out group-hover:rotate-[-6deg] group-hover:scale-105">
        <LogoMark className="h-9 w-9" idPrefix={idPrefix} />
      </span>
      <span className="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.02em] text-white">
        Cinema<span className="text-gradient">Cast</span>
      </span>
    </Link>
  );
}
