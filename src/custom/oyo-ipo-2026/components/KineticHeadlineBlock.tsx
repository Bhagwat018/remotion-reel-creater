import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface KineticHeadlineBlockProps {
  triggerFrame?: number;
  title?: string;
  value?: string;
  accent?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export const KineticHeadlineBlock: React.FC<KineticHeadlineBlockProps> = ({
  triggerFrame = 0,
  title = "KineticHeadlineBlock",
  value = "",
  accent = "#E11D48",
  x = 64,
  y = 340,
  width = 440,
  height = 200,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = frame - triggerFrame;
  if (rel < 0) return null;

  const enter = spring({ frame: rel, fps, config: { damping: 14, stiffness: 160 } });
  const floatY = Math.sin(rel * 0.09) * 6;
  const scale = interpolate(enter, [0, 1], [0.85, 1]);
  const opacity = interpolate(enter, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: Math.max(300, y) + floatY,
        width,
        minHeight: height,
        opacity,
        transform: `scale(${scale})`,
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        border: `3px solid ${accent}`,
        boxShadow: "0 14px 36px rgba(15, 23, 42, 0.08)",
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="16" stroke={accent} strokeWidth="3" fill={accent + "18"} />
          <path d="M11 18L16 23L25 13" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{ fontSize: 28, fontWeight: 700, color: "#0F172A", fontFamily: "Outfit, sans-serif" }}>
          {title}
        </span>
      </div>
      {value ? (
        <div style={{ fontSize: 56, fontWeight: 800, color: accent, fontVariantNumeric: "tabular-nums", fontFamily: "Outfit, sans-serif", marginTop: 12 }}>
          {value}
        </div>
      ) : null}
    </div>
  );
};
