import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const OldOwnerExitBagCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const driftX = Math.sin(elapsed * 0.2) * 14;

  return (
    <div
      data-el="OldOwnerExitBagCard"
      style={{
        position: "absolute",
        top: 235,
        left: 0,
        width: 984,
        height: 795,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 34,
          padding: 44,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: `10px 10px 0px ${PALETTE.vermilion}`,
        }}
      >
        <svg width="260" height="260" viewBox="0 0 260 260" style={{ transform: `translateX(${driftX}px)` }}>
          <rect x="45" y="75" width="170" height="140" rx="26" fill={PALETTE.vermilionSoft} stroke={PALETTE.borderDark} strokeWidth="6" />
          <path d="M90 75 V52 C90 38 170 38 170 52 V75" fill="none" stroke={PALETTE.borderDark} strokeWidth="6" />
          <text x="130" y="165" textAnchor="middle" fontSize="72" fontWeight="800" fill={PALETTE.vermilion} fontFamily={FONT_HEADING}>
            ₹
          </text>
        </svg>

        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.ink, textAlign: "center" }}>
          47% Cash-Out Exit
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted, textAlign: "center" }}>
          Ye paisa company ke kaam nahi, purane malikon ki jeb mein jata hai.
        </div>
      </div>
    </div>
  );
};
