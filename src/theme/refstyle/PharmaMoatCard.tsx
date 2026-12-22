import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface PharmaMoatCardProps {
  title?: string;
  badge?: string;
  items?: Array<{ label: string; sub?: string; color?: string }>;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const PharmaMoatCard: React.FC<PharmaMoatCardProps> = ({
  title = "TOPICAL PHARMA LEADER",
  badge = "MONOPOLY PAKAD",
  items = [
    { label: "CREAMS", sub: "Topical", color: "navy" },
    { label: "GELS", sub: "Specialty", color: "orange" },
    { label: "SOFRAMYCIN", sub: "Flagship", color: "green" },
  ],
  x = 0.5,
  y = 0.39,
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

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 410,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "26px 36px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 38, color: REF_COLORS.ink }}>{title}</span>
        <span
          style={{
            backgroundColor: REF_COLORS.pyellow,
            color: REF_COLORS.ink,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 36,
            padding: "8px 20px",
            borderRadius: 12,
          }}
        >
          {badge}
        </span>
      </div>

      {/* 3 Pure-Vector Topical Product Cards */}
      <div style={{ display: "flex", gap: 18 }}>
        {items.map((item, idx) => {
          const accent = resolveRefColor(item.color, REF_COLORS.navy);
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                backgroundColor: "#EFECE0",
                borderRadius: 18,
                padding: "20px 14px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              {/* Custom Ointment Tube / Gel Drop / Medical Cross Vector */}
              {idx === 0 && (
                <svg width="64" height="64" viewBox="0 0 64 64">
                  <rect x="20" y="16" width="24" height="36" rx="6" fill={accent} />
                  <rect x="25" y="8" width="14" height="8" rx="2" fill="#57554E" />
                  <line x1="26" y1="30" x2="38" y2="30" stroke={REF_COLORS.offwhite} strokeWidth="4" strokeLinecap="round" />
                  <line x1="32" y1="24" x2="32" y2="36" stroke={REF_COLORS.offwhite} strokeWidth="4" strokeLinecap="round" />
                </svg>
              )}
              {idx === 1 && (
                <svg width="64" height="64" viewBox="0 0 64 64">
                  <path d="M32 10 C32 10 50 30 50 42 C50 52 42 58 32 58 C22 58 14 52 14 42 C14 30 32 10 32 10 Z" fill={accent} />
                  <circle cx="26" cy="40" r="4" fill={REF_COLORS.offwhite} opacity={0.8} />
                </svg>
              )}
              {idx >= 2 && (
                <svg width="64" height="64" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="24" fill={accent} />
                  <rect x="28" y="18" width="8" height="28" rx="3" fill={REF_COLORS.offwhite} />
                  <rect x="18" y="28" width="28" height="8" rx="3" fill={REF_COLORS.offwhite} />
                </svg>
              )}
              <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 36, color: accent, textAlign: "center", lineHeight: 1.1 }}>
                {item.label}
              </div>
              {item.sub && (
                <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 36, color: "#57554E", textAlign: "center", lineHeight: 1.1 }}>
                  {item.sub}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
