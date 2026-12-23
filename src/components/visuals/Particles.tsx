type ParticlesProps = {
  count?: number;
  className?: string;
  seed?: number;
};

function pseudo(i: number, seed: number) {
  const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

/** Subtle floating dust particles. Purely decorative. */
export function Particles({ count = 16, className = "", seed = 4 }: ParticlesProps) {
  const items = Array.from({ length: count }, (_, i) => {
    const left = pseudo(i, seed) * 100;
    const top = pseudo(i, seed + 1) * 100;
    const size = 1.5 + pseudo(i, seed + 2) * 2.5;
    const dur = 7 + pseudo(i, seed + 3) * 9;
    const delay = -pseudo(i, seed + 4) * dur;
    const opacity = 0.18 + pseudo(i, seed + 5) * 0.4;
    const teal = pseudo(i, seed + 6) > 0.35;
    return { left, top, size, dur, delay, opacity, teal };
  });

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {items.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-float-soft"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            background: p.teal ? "#53DFFF" : "#8275FF",
            boxShadow: `0 0 ${p.size * 3}px ${p.teal ? "#53DFFF" : "#8275FF"}`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
