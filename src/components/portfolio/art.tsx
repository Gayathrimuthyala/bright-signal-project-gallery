import type { ReactNode } from "react";

export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-1.75 3.62-1.75 3.87 0 4.5 2.4 4.5 5.6v5.65h-4v-5c0-1.2-.02-2.75-1.75-2.75s-2 1.3-2 2.65v5.1h-4.25v-11Z" />
    </svg>
  );
}

const grid = [30, 60, 90].map((y) => (
  <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.08" />
));

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 120" className="h-full w-full text-foreground" aria-hidden="true">
      {grid}
      {children}
    </svg>
  );
}

export function ProjectArt({ kind }: { kind: "bars" | "budget" | "hand" }) {
  if (kind === "bars") {
    const bars = [
      [40, 55, "var(--brand-cyan)"],
      [80, 82, "var(--brand-cyan)"],
      [120, 40, "var(--brand-blue)"],
      [160, 66, "var(--brand-blue)"],
      [200, 28, "var(--brand-violet)"],
      [240, 90, "var(--brand-cyan)"],
      [280, 48, "var(--brand-violet)"],
    ] as const;
    return (
      <Frame>
        {bars.map(([x, h, c]) => (
          <rect key={x} x={x - 11} y={108 - h} width="22" height={h} rx="5" fill={c} />
        ))}
      </Frame>
    );
  }
  if (kind === "budget") {
    const c = 2 * Math.PI * 34;
    const parts = [
      [0.45, "var(--brand-cyan)", 0],
      [0.3, "var(--brand-blue)", 0.45],
      [0.25, "var(--brand-violet)", 0.75],
    ] as const;
    const rows = [
      [34, 110, "var(--brand-cyan)"],
      [58, 80, "var(--brand-blue)"],
      [82, 56, "var(--brand-violet)"],
    ] as const;
    return (
      <Frame>
        <g transform="rotate(-90 90 62)">
          {parts.map(([f, col, off]) => (
            <circle
              key={col}
              cx="90"
              cy="62"
              r="34"
              fill="none"
              stroke={col}
              strokeWidth="14"
              strokeDasharray={`${f * c - 3} ${c}`}
              strokeDashoffset={-off * c}
            />
          ))}
        </g>
        {rows.map(([y, w, col]) => (
          <g key={y}>
            <circle cx="166" cy={y + 4} r="4" fill={col} />
            <rect x="180" y={y} width={w} height="8" rx="4" fill={col} fillOpacity="0.75" />
          </g>
        ))}
      </Frame>
    );
  }
  const wrist = [160, 108] as const;
  const fingers = [
    [[128, 92], [108, 78], [94, 66]],
    [[142, 66], [136, 44], [132, 26]],
    [[160, 62], [160, 36], [160, 16]],
    [[178, 66], [184, 44], [188, 28]],
    [[194, 76], [206, 60], [214, 48]],
  ] as const;
  return (
    <Frame>
      {fingers.map((f, i) => (
        <polyline
          key={i}
          points={[wrist, ...f].map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke="var(--brand-blue)"
          strokeWidth="2"
          strokeOpacity="0.8"
        />
      ))}
      <polyline
        points={fingers.map((f) => f[0].join(",")).join(" ")}
        fill="none"
        stroke="var(--brand-blue)"
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <circle cx={wrist[0]} cy={wrist[1]} r="5" fill="var(--brand-violet)" />
      {fingers.flatMap((f, i) =>
        f.map((p, j) => (
          <circle
            key={`${i}-${j}`}
            cx={p[0]}
            cy={p[1]}
            r="4"
            fill={j === 2 ? "var(--brand-cyan)" : "var(--brand-blue)"}
          />
        )),
      )}
      <rect x="236" y="50" width="60" height="24" rx="12" fill="var(--chip)" />
      <text x="266" y="66" textAnchor="middle" fontSize="11" fill="var(--brand-cyan)" fontFamily="var(--font-mono)">
        "Hello"
      </text>
    </Frame>
  );
}
