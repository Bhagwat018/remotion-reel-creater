import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const PuranaKarzChainCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideX = interpolate(elapsed, [0, 12], [40, 0], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="PuranaKarzChainCard"
      style={{
        position: "absolute",
        top: 190,
        left: 508,
        width: 476,
        height: 465,
        transform: `translateX(${slideX}px) scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.vermilionSoft,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 32,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.vermilion }}>
          Loan Repayment
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.3 }}>
          Naye IPO ka 3/4th paisa purane loan bharne mein jayega.
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Sirf 25% baki kaamon ke liye
        </div>
      </div>
    </div>
  );
};
