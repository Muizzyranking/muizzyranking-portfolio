"use client";

import { useReducedMotion } from "framer-motion";

const ORBIT_ANGLES = [-30, 30, 90] as const;

const COMPASS_TICKS = Array.from({ length: 12 }, (_, i) => {
  const rad = (i * 30 * Math.PI) / 180;
  const x1 = Number((120 + Math.cos(rad) * 94).toFixed(2));
  const y1 = Number((120 + Math.sin(rad) * 94).toFixed(2));
  const x2 = Number((120 + Math.cos(rad) * (i % 3 === 0 ? 102 : 98)).toFixed(2));
  const y2 = Number((120 + Math.sin(rad) * (i % 3 === 0 ? 102 : 98)).toFixed(2));
  return { x1, y1, x2, y2, major: i % 3 === 0 };
});

export default function ConvergenceIllustration() {
  const reduce = useReducedMotion();

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-md)] border border-border bg-bg-elevated shadow-[var(--shadow-soft)]">
      {/* Soft center bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--color-accent) 16%, transparent), transparent 62%)",
        }}
      />

      <svg viewBox="0 0 240 240" className="relative h-full w-full" role="img" aria-label="Interlocking harmonic system rings">
        <defs>
          <radialGradient id="convergence-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-accent-bright)" stopOpacity="0.6" />
            <stop offset="55%" stopColor="var(--color-accent)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Precision outer astrolabe ring & compass ticks */}
        <circle cx="120" cy="120" r="98" fill="none" stroke="var(--color-border-subtle)" strokeWidth="0.9" />
        {COMPASS_TICKS.map((tick) => (
          <line
            key={`${tick.x1}-${tick.y1}`}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.major ? "var(--color-accent)" : "var(--color-border)"}
            strokeOpacity={tick.major ? 0.6 : 0.8}
            strokeWidth={tick.major ? 1.2 : 0.9}
          />
        ))}

        {/* Inner subtle structural triangle */}
        <polygon points="120,66 167,147 73,147" fill="none" stroke="var(--color-border-subtle)" strokeWidth="0.9" strokeDasharray="2 4" />

        {/* Three interwoven harmonic orbital ribbons */}
        {ORBIT_ANGLES.map((angle, idx) => (
          <g key={angle} transform={`rotate(${angle} 120 120)`}>
            <ellipse
              cx="120"
              cy="120"
              rx="80"
              ry="29"
              fill="none"
              stroke="var(--color-border)"
              strokeOpacity={idx === 1 ? 0.85 : 0.65}
              strokeWidth="1.15"
            />
            {!reduce && (
              <ellipse
                cx="120"
                cy="120"
                rx="80"
                ry="29"
                fill="none"
                stroke={idx === 0 ? "var(--color-text-primary)" : "var(--color-accent-bright)"}
                strokeOpacity={idx === 0 ? 0.7 : 0.85}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="66 295"
                className="svg-dash-flow"
                style={{ animationDelay: `${idx * -2.5}s` }}
              />
            )}
          </g>
        ))}

        {/* Luminous intersection core */}
        <circle cx="120" cy="120" r="24" fill="url(#convergence-glow)" className={reduce ? undefined : "svg-breathe"} />
        <circle cx="120" cy="120" r="10" fill="var(--color-background)" stroke="var(--color-accent)" strokeWidth="1.35" />
        <circle cx="120" cy="120" r="3.5" fill="var(--color-text-primary)" />
      </svg>
    </div>
  );
}
