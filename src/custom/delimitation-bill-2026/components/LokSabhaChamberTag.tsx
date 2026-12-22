import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitFontSize, SfxHit, useWordTrigger } from "../motion";

export const LokSabhaChamberTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const title = "Lok Sabha Ki Nayi Limit";
  const size = fitFontSize(title, FONT_HEADING, 700, 880, 58, 42);
  const shimmer = 1 + Math.sin(elapsed * 0.14) * 0.02;

  return (
    <div
      data-el="LokSabhaChamberTag"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `translateY(${(1 - spr) * -32}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.forest,
          color: PALETTE.surface,
          borderRadius: 28,
          border: `4px solid ${PALETTE.borderDark}`,
          padding: "32px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.marigoldSoft }}>
            MAXIMUM SANCTIONED CAP
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: size, fontWeight: 700, marginTop: 6 }}>
            {title}
          </div>
        </div>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 700, color: PALETTE.marigoldSoft }}>
          850
        </span>
      </div>

      {/* Teaser stage held until Ceiling850Speedometer pops */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderDark}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          transform: `scale(${shimmer})`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 80, fontWeight: 700, color: PALETTE.muted }}>
          550
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 700, color: PALETTE.terracotta }}>
          →
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.forest }}>
          850
        </div>
      </div>
    </div>
  );
};
