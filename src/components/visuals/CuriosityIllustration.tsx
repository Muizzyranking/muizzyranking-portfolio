"use client";

import { m, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { useRef } from "react";
import { EASE } from "@/lib/motion";

const CONSTELLATION_NODES = [
  { cx: 74, cy: 96, r: 2, delay: "0s" },
  { cx: 112, cy: 64, r: 2.3, delay: "0.9s" },
  { cx: 208, cy: 68, r: 2.2, delay: "1.8s" },
  { cx: 248, cy: 102, r: 1.9, delay: "2.6s" },
  { cx: 92, cy: 126, r: 1.4, delay: "1.3s" },
  { cx: 228, cy: 124, r: 1.5, delay: "0.4s" },
];

export default function CuriosityIllustration() {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 160, damping: 24, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 160, damping: 24, mass: 0.7 });
  const parallaxTransform = useMotionTemplate`translate3d(${springX}px, ${springY}px, 0)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 8);
    rawY.set(ny * 8);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-xl)] border border-border bg-bg-elevated shadow-[var(--shadow-soft)]"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-subtle) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 25%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 25%, transparent 100%)",
        }}
      />

      {/* Ambient horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--color-accent) 16%, transparent), transparent 62%)",
        }}
      />

      <m.div style={reduce ? undefined : { transform: parallaxTransform }} className="relative h-full w-full">
        <svg viewBox="0 0 320 320" className="h-full w-full" role="img" aria-label="Abstract architectural and celestial illustration">
          <defs>
            <linearGradient id="curiosity-horizon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-border)" stopOpacity="0" />
              <stop offset="22%" stopColor="var(--color-accent)" stopOpacity="0.45" />
              <stop offset="50%" stopColor="var(--color-accent-bright)" stopOpacity="0.9" />
              <stop offset="78%" stopColor="var(--color-accent)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--color-border)" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="curiosity-spine" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.15" />
              <stop offset="55%" stopColor="var(--color-accent)" stopOpacity="0.7" />
              <stop offset="100%" stopColor="var(--color-text-primary)" stopOpacity="0.95" />
            </linearGradient>

            <radialGradient id="curiosity-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-accent-bright)" stopOpacity="0.55" />
              <stop offset="60%" stopColor="var(--color-accent)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Upper celestial astrolabe arcs (sky realm) */}
          <g fill="none" stroke="var(--color-border)" strokeWidth="0.9">
            <path d="M 42 152 A 118 118 0 0 1 278 152" strokeOpacity="0.55" strokeDasharray="2 6" />
            <path d="M 76 152 A 84 84 0 0 1 244 152" strokeOpacity="0.7" />
            <path d="M 110 152 A 50 50 0 0 1 210 152" stroke="var(--color-accent)" strokeOpacity="0.28" />
          </g>

          {/* Constellation linkages */}
          <m.path
            d="M 74 96 L 112 64 L 160 94 L 208 68 L 248 102"
            fill="none"
            stroke="var(--color-accent)"
            strokeOpacity="0.26"
            strokeWidth="0.9"
            strokeDasharray="2 4"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
          />

          {/* Twinkling constellation stars */}
          {CONSTELLATION_NODES.map((star) => (
            <circle
              key={`${star.cx}-${star.cy}`}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="var(--color-text-primary)"
              className={reduce ? undefined : "svg-twinkle"}
              style={reduce ? { opacity: 0.65 } : { animationDelay: star.delay }}
            />
          ))}

          {/* Horizon line separating visible surface from hidden depth */}
          <line x1="28" y1="152" x2="292" y2="152" stroke="url(#curiosity-horizon)" strokeWidth="1.25" />

          {/* Beneath the surface: three isometric architectural strata */}
          <g fill="var(--color-surface)" fillOpacity="0.55">
            {/* Top stratum */}
            <m.path
              d="M 160 168 L 228 186 L 160 204 L 92 186 Z"
              stroke="var(--color-border)"
              strokeWidth="1.1"
              initial={reduce ? false : { opacity: 0, transform: "translateY(8px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.2 }}
            />
            {/* Middle stratum */}
            <m.path
              d="M 160 206 L 214 221 L 160 236 L 106 221 Z"
              stroke="var(--color-accent)"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              initial={reduce ? false : { opacity: 0, transform: "translateY(10px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.32 }}
            />
            {/* Deep core stratum */}
            <m.path
              d="M 160 242 L 198 253 L 160 264 L 122 253 Z"
              stroke="var(--color-border)"
              strokeWidth="1.1"
              initial={reduce ? false : { opacity: 0, transform: "translateY(12px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.44 }}
            />
          </g>

          {/* Symmetrical curved conduits rising from deep architecture to surface */}
          <g fill="none">
            <path d="M 122 253 C 90 234, 86 196, 108 152" stroke="var(--color-border)" strokeWidth="1" />
            <path d="M 198 253 C 230 234, 234 196, 212 152" stroke="var(--color-border)" strokeWidth="1" />

            {!reduce && (
              <>
                <path
                  d="M 122 253 C 90 234, 86 196, 108 152"
                  stroke="var(--color-accent-bright)"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeDasharray="24 156"
                  className="svg-conduit-flow"
                />
                <path
                  d="M 198 253 C 230 234, 234 196, 212 152"
                  stroke="var(--color-accent-bright)"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeDasharray="24 156"
                  className="svg-conduit-flow"
                  style={{ animationDelay: "-1.9s" }}
                />
              </>
            )}
          </g>

          {/* Central luminous spine connecting foundation to celestial focal point */}
          <m.line
            x1="160"
            y1="264"
            x2="160"
            y2="94"
            stroke="url(#curiosity-spine)"
            strokeWidth="1.4"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          />

          {/* Strata intersection nodes */}
          <circle cx="160" cy="253" r="2.6" fill="var(--color-accent)" />
          <circle cx="160" cy="221" r="2.6" fill="var(--color-accent-bright)" />
          <circle cx="160" cy="186" r="2.6" fill="var(--color-accent)" />
          <circle cx="160" cy="152" r="3" fill="var(--color-text-primary)" />

          {/* Focal celestial beacon / eclipse node */}
          <circle cx="160" cy="94" r="24" fill="url(#curiosity-core-glow)" className={reduce ? undefined : "svg-breathe"} />
          <circle cx="160" cy="94" r="14" fill="var(--color-background)" stroke="var(--color-accent)" strokeWidth="1.25" />
          <path d="M 160 83 L 163 91 L 171 94 L 163 97 L 160 105 L 157 97 L 149 94 L 157 91 Z" fill="var(--color-text-primary)" />
        </svg>
      </m.div>
    </div>
  );
}
