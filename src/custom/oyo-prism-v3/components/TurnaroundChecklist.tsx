import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const TurnaroundChecklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });

  return (
    <StickerCard
      name="TurnaroundChecklist"
      role="hero"
      bg={PALETTE.cream}
      style={{
        position: "absolute",
        left: 72,
        top: 235,
        width: 868,
        height: 540,
        padding: 36,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${0.85 + s * 0.15})`,
      }}
    >
      <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 88, color: PALETTE.ink, lineHeight: 1 }}>
        TURNAROUND RECAP
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {[
          { label: "PROFITABLE TURNAROUND", color: PALETTE.emerald },
          { label: "₹3,350 CR (50% CUT)", color: PALETTE.cobalt },
          { label: "0% OFS = 100% GROWTH", color: PALETTE.crimson },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              backgroundColor: PALETTE.fields.butter.bg,
              border: `4px solid ${PALETTE.ink}`,
              borderRadius: 18,
              padding: "14px 24px",
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 56,
              color: item.color,
            }}
          >
            <span>✓</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </StickerCard>
  );
};
