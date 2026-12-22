import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const OutOfPocketLedgerCard: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideX = interpolate(spr, [0, 1], [85, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 710,
        left: 0,
        width: 984,
        height: 344,
        padding: "36px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.ultramarineSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateX(${slideX}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
        OUT-OF-POCKET LEDGER
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        <div
          style={{
            flex: 1,
            padding: "22px 26px",
            borderRadius: 22,
            backgroundColor: PALETTE.surfaceElevated,
            border: `2px solid ${PALETTE.border}`,
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24, color: PALETTE.inkMuted }}>
            MONTHLY INPUT
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 40, color: PALETTE.ink }}>
            ₹10,000
          </div>
        </div>
        <div
          style={{
            flex: 1,
            padding: "22px 26px",
            borderRadius: 22,
            backgroundColor: PALETTE.surfaceElevated,
            border: `2px solid ${PALETTE.border}`,
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24, color: PALETTE.inkMuted }}>
            MONTHS
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 40, color: PALETTE.ink }}>
            300
          </div>
        </div>
        <div
          style={{
            flex: 1,
            padding: "22px 26px",
            borderRadius: 22,
            backgroundColor: PALETTE.ultramarine,
            color: "#FFFFFF",
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24, color: PALETTE.ultramarineSoft }}>
            TOTAL COST
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 40 }}>
            ₹30 Lakh
          </div>
        </div>
      </div>
    </div>
  );
};
