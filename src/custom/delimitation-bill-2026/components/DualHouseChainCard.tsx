import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const DualHouseChainCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const arrowShift = Math.sin(elapsed * 0.2) * 6;

  return (
    <div
      data-el="DualHouseChainCard"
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
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderDark}`,
          boxShadow: `8px 8px 0px ${PALETTE.forest}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
          DONO SADAN SE MANZOORI
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: PALETTE.forestSoft,
              borderRadius: 24,
              border: `3.5px solid ${PALETTE.forest}`,
              padding: 32,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.ink }}>
              Lok Sabha
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest, marginTop: 8 }}>
              PASSED (363) ✓
            </div>
          </div>

          <svg width="72" height="54" viewBox="0 0 72 54" style={{ transform: `translateX(${arrowShift}px)`, flexShrink: 0 }}>
            <path d="M 8 27 H 56 M 40 12 L 58 27 L 40 42" fill="none" stroke={PALETTE.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <div
            style={{
              flex: 1,
              backgroundColor: PALETTE.forest,
              color: PALETTE.surface,
              borderRadius: 24,
              border: `3.5px solid ${PALETTE.borderDark}`,
              padding: 32,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700 }}>
              Rajya Sabha
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.marigoldSoft, marginTop: 8 }}>
              PASSED ✓
            </div>
          </div>
        </div>
      </div>

      {/* Teaser below covered cleanly when UpperHousePassStamp pops */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.forestSoft,
          borderRadius: 30,
          border: `3.5px solid ${PALETTE.forest}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 50, fontWeight: 700, color: PALETTE.ink }}>
          Rajya Sabha Se Bhi Bill Pass Hua
        </div>
      </div>
    </div>
  );
};
