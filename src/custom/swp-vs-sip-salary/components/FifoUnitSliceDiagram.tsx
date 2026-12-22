import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const FifoUnitSliceDiagram: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, settleScale, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const gainWidth = interpolate(elapsed, [0, 20], [10, 46], { extrapolateClamp: true });

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 730,
        padding: "42px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="switch.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
          SWP TAX MECHANISM (FIFO RULE)
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 54, lineHeight: 1.05, color: PALETTE.ink }}>
          HAR SWP PAYOUT = 2 HISSE
        </div>
      </div>

      {/* Horizontal segmented bar splitting Principal vs Gain */}
      <div
        style={{
          width: "100%",
          height: 150,
          borderRadius: 28,
          overflow: "hidden",
          display: "flex",
          border: `3px solid ${PALETTE.ink}`,
        }}
      >
        <div
          style={{
            width: `${100 - gainWidth}%`,
            backgroundColor: PALETTE.jade,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
          }}
        >
          <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 34 }}>PRINCIPAL</span>
          <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24 }}>0% TAX (Aapka Paisa)</span>
        </div>

        <div
          style={{
            width: `${gainWidth}%`,
            backgroundColor: PALETTE.copper,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
          }}
        >
          <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 34 }}>MUNAFA</span>
          <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24 }}>ONLY GAIN TAXED</span>
        </div>
      </div>

      <div
        style={{
          padding: "24px 30px",
          borderRadius: 24,
          backgroundColor: PALETTE.surfaceSubtle,
          border: `2px solid ${PALETTE.border}`,
          fontFamily: FONT_BODY,
          fontWeight: 600,
          fontSize: 29,
          color: PALETTE.ink,
        }}
      >
        Poori withdrawal par tax nahi lagta — sirf profit wale hisse par lagta hai.
      </div>
    </div>
  );
};
