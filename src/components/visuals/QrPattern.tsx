"use client";

import { useMemo, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type QrPatternProps = {
  className?: string;
  /** Number of modules per side (odd number, >= 21). */
  modules?: number;
  seed?: number;
  /** Module color. Place on a light tile for a classic QR look. */
  color?: string;
  /** Animate modules in when scrolled into view. */
  animate?: boolean;
};

function rand(x: number, y: number, seed: number) {
  let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263) ^ Math.imul(seed + 7, 144665);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function finderValue(x: number, y: number, ox: number, oy: number): boolean | null {
  const dx = x - ox;
  const dy = y - oy;
  if (dx < 0 || dx > 6 || dy < 0 || dy > 6) return null;
  const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
  return ring !== 2;
}

/**
 * Decorative QR-style matrix drawn from a deterministic pattern.
 * It is a visual symbol, not a scannable code.
 */
export function QrPattern({
  className = "h-24 w-24",
  modules = 25,
  seed = 7,
  color = "#0A1220",
  animate = false,
}: QrPatternProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();

  const cells = useMemo(() => {
    const n = modules;
    const list: { x: number; y: number; d: number }[] = [];
    const corners: [number, number][] = [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ];
    const alignStart = n - 9;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        let filled: boolean | null = null;
        for (const [ox, oy] of corners) {
          // include the 1-module separator around each finder pattern
          if (x >= ox - 1 && x <= ox + 7 && y >= oy - 1 && y <= oy + 7) {
            const v = finderValue(x, y, ox, oy);
            if (v !== null) filled = v;
            else if (x >= ox && x <= ox + 6 && y >= oy && y <= oy + 6) filled = false;
            else if (filled === null) filled = false;
          }
        }
        if (filled === null) {
          // alignment pattern (bottom-right)
          const ax = x - alignStart;
          const ay = y - alignStart;
          if (ax >= 0 && ax <= 4 && ay >= 0 && ay <= 4) {
            const ring = Math.max(Math.abs(ax - 2), Math.abs(ay - 2));
            filled = ring !== 1;
          }
        }
        if (filled === null) {
          // timing pattern
          if (x === 6 || y === 6) {
            filled = (x + y) % 2 === 0;
          }
        }
        if (filled === null) {
          filled = rand(x, y, seed) > 0.52;
        }
        if (filled) {
          list.push({ x, y, d: Math.round((x + y) * 7 + rand(x, y, seed + 3) * 90) });
        }
      }
    }
    return list;
  }, [modules, seed]);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${modules} ${modules}`}
      className={`${className} ${inView ? "qr-live" : ""}`}
      role="img"
      aria-label="QR code illustration"
    >
      {cells.map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x + 0.06}
          y={c.y + 0.06}
          width={0.88}
          height={0.88}
          rx={0.2}
          fill={color}
          className={animate ? "qr-module" : undefined}
          style={animate ? { animationDelay: reduce ? "0ms" : `${c.d}ms` } : undefined}
        />
      ))}
    </svg>
  );
}
