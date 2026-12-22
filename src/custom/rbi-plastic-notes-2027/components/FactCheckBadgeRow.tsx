import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const FactCheckBadgeRow: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.16) * 4;

  return (
    <div
      data-el="FactCheckBadgeRow"
      style={{
        position: "absolute",
        top: 384,
        left: 494,
        width: 490,
        height: 408,
        backgroundColor: PALETTE.card,
        borderRadius: 30,
        border: `4px solid ${PALETTE.sapphire}`,
        boxShadow: `8px 8px 0px ${PALETTE.darkBorder}`,
        padding: 36,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="click.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.sapphire }}>
        100% Fact-Checked
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {["✓ 200 Crore Trial Verified", "✓ April 2027 Prep Confirmed", "✓ Paper Notes Valid"].map((t) => (
          <div
            key={t}
            style={{
              backgroundColor: PALETTE.sapphireSoft,
              borderRadius: 16,
              padding: "14px 20px",
              fontFamily: FONT_BODY,
              fontSize: 25,
              fontWeight: 700,
              color: PALETTE.ink,
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
};
