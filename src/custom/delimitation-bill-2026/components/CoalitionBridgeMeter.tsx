import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const CoalitionBridgeMeter: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const fillW = interpolate(elapsed, [0, 26], [35, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="CoalitionBridgeMeter"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 430,
        backgroundColor: PALETTE.forestSoft,
        borderRadius: 30,
        border: `4px solid ${PALETTE.forest}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 35}px)`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 700, color: PALETTE.ink }}>
          Sabke Saath Se Bana Bridge
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
          353+ CROSSED
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        {["BJP (240)", "NDA Allies", "DMK + NCP", "363 VOTES"].map((lbl, idx) => (
          <div
            key={lbl}
            style={{
              flex: 1,
              backgroundColor: idx === 3 ? PALETTE.forest : PALETTE.surface,
              color: idx === 3 ? PALETTE.surface : PALETTE.ink,
              borderRadius: 18,
              border: `3px solid ${PALETTE.borderDark}`,
              padding: "18px 12px",
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            {lbl}
          </div>
        ))}
      </div>

      <div style={{ height: 34, borderRadius: 999, backgroundColor: PALETTE.surface, border: `3px solid ${PALETTE.borderDark}`, overflow: "hidden" }}>
        <div style={{ width: `${fillW}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.marigold}, ${PALETTE.civicBlue}, ${PALETTE.forest})` }} />
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        NDA sahayogiyon ke saath opposition ke dalon ne bhi haan kaha
      </div>
    </div>
  );
};
