import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PrimarySourcesLedger: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const dot = 0.5 + 0.5 * Math.sin(elapsed * 0.2);

  return (
    <div
      data-el="PrimarySourcesLedger"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.sapphireSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.sapphire}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="page-turn.wav" volume={0.14} />
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: PALETTE.sapphire, opacity: dot }} />
          <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.sapphire }}>
            PRIMARY SOURCES
          </span>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink, marginTop: 4 }}>
          RBI Brief (Dec 4, 2026) • PIB • BRBNMPL
        </div>
      </div>
    </div>
  );
};
