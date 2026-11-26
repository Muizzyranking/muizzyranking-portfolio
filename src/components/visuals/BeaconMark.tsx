"use client";

import { useReducedMotion } from "framer-motion";

export default function BeaconMark() {
  const reduce = useReducedMotion();

  return (
    <div className="relative size-24">
      {/* Signature offset sage frame */}
      <div aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1 rounded-[var(--radius-xl)] border-2 border-accent/50" />

      <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-border bg-bg-elevated shadow-[var(--shadow-soft)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--color-accent) 20%, transparent), transparent 68%)",
          }}
        />

        <svg viewBox="0 0 96 96" className="relative size-full" role="img" aria-label="Muiz Oyebowale celestial mark">
          <defs>
            <radialGradient id="beacon-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-accent-bright)" stopOpacity="0.6" />
              <stop offset="65%" stopColor="var(--color-accent)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer precision arcs + orbiting satellite */}
          <g className={reduce ? undefined : "svg-orbit-slow"} style={{ transformOrigin: "48px 48px" }}>
            <circle cx="48" cy="48" r="33" fill="none" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="36 16" />
            <circle cx="48" cy="15" r="2.4" fill="var(--color-accent-bright)" />
          </g>

          {/* Inner subtle ring */}
          <circle cx="48" cy="48" r="22" fill="none" stroke="var(--color-accent)" strokeOpacity="0.28" strokeWidth="1" />

          {/* Breathing radial glow behind star */}
          <circle cx="48" cy="48" r="18" fill="url(#beacon-glow)" className={reduce ? undefined : "svg-breathe"} />

          {/* 4-point North Star */}
          <path
            d="M 48 24 Q 50.5 45.5 72 48 Q 50.5 50.5 48 72 Q 45.5 50.5 24 48 Q 45.5 45.5 48 24 Z"
            fill="var(--color-surface-raised)"
            stroke="var(--color-accent)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          {/* Warm cream center point */}
          <circle cx="48" cy="48" r="3" fill="var(--color-text-primary)" />
        </svg>
      </div>
    </div>
  );
}
