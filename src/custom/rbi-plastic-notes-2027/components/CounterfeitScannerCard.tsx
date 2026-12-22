import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const CounterfeitScannerCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const scanX = interpolate((elapsed * 12) % 440, [0, 440], [30, 470]);

  return (
    <div
      data-el="CounterfeitScannerCard"
      style={{
        position: "absolute",
        top: 234,
        left: 374,
        width: 610,
        height: 558,
        backgroundColor: PALETTE.card,
        borderRadius: 30,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.sapphire}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="switch.wav" volume={0.14} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
        UV Security Scan
      </div>

      <div style={{ position: "relative", height: 270, backgroundColor: PALETTE.darkBorder, borderRadius: 24, padding: 28, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ width: 430, height: 170, borderRadius: 18, backgroundColor: PALETTE.ochreSoft, border: `4px solid ${PALETTE.vermilion}`, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.ink }}>₹10</span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.vermilion, border: `4px solid ${PALETTE.vermilion}`, padding: "6px 18px", borderRadius: 12 }}>FAKE?</span>
        </div>
        <div style={{ position: "absolute", top: 0, left: scanX, width: 10, height: "100%", backgroundColor: PALETTE.sapphireSoft, boxShadow: `0 0 18px 6px ${PALETTE.sapphire}` }} />
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
        Bina security check kiye naya note accept na karein
      </div>
    </div>
  );
};
