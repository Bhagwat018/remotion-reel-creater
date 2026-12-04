import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface ClientItem {
  name: string;
  tag: string;
  tone?: string;
}

export interface ClientGridProps {
  clients: ClientItem[];
  repeatPct?: number;
  repeatLabel?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const ClientGrid: React.FC<ClientGridProps> = ({
  clients = [],
  repeatPct = 90,
  repeatLabel = "REPEAT BUSINESS",
  x = 0.5,
  y = 0.41,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);

  const grow = Math.min(Math.max((t - startSec - 0.2) / 1.0, 0), 1);
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const filled = circ * (repeatPct / 100) * grow;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 880,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "28px 36px",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        zIndex: 18,
      }}
    >
      {/* Top Row: Client Cards with Factory Vector Icon */}
      <div style={{ display: "flex", gap: 20 }}>
        {clients.map((c, idx) => {
          const accent = resolveRefColor(c.tone, REF_COLORS.navy);
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                backgroundColor: "#EFECE0",
                borderRadius: 18,
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              {/* Pure Vector Industrial Gear/Plant Icon */}
              <svg width="56" height="56" viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
                <rect x="6" y="26" width="52" height="32" rx="6" fill={accent} />
                <polygon points="10,26 24,14 24,26 38,14 38,26 54,14 54,26" fill={accent} opacity={0.85} />
                <rect x="16" y="36" width="12" height="12" rx="2" fill={REF_COLORS.offwhite} />
                <rect x="36" y="36" width="12" height="12" rx="2" fill={REF_COLORS.offwhite} />
              </svg>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 36, color: REF_COLORS.ink, lineHeight: 1.1 }}>
                  {c.name}
                </div>
                <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 36, color: accent, lineHeight: 1.1 }}>
                  {c.tag}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Row: 90% Repeat Ring */}
      <div
        style={{
          backgroundColor: REF_COLORS.pgreen,
          borderRadius: 18,
          padding: "16px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="132" height="132" viewBox="0 0 132 132">
            <circle cx="66" cy="66" r={radius} fill="none" stroke="rgba(30,110,60,0.18)" strokeWidth="14" />
            <circle
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              stroke={REF_COLORS.green}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${filled} ${circ}`}
              transform="rotate(-90 66 66)"
            />
            <text
              x="66"
              y="77"
              textAnchor="middle"
              fontFamily={REF_FONT}
              fontWeight="800"
              fontSize="36"
              fill={REF_COLORS.green}
            >
              {`${Math.round(repeatPct * grow)}%`}
            </text>
          </svg>
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 44, color: REF_COLORS.green }}>
            {repeatLabel}
          </div>
        </div>
      </div>
    </div>
  );
};
