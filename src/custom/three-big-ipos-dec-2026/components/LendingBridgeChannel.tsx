import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const LendingBridgeChannel: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const flowX = (elapsed * 10) % 240;
  const slideX = interpolate(elapsed, [0, 12], [-40, 0], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="LendingBridgeChannel"
      style={{
        position: "absolute",
        top: 345,
        left: 0,
        width: 984,
        height: 385,
        transform: `translateX(${slideX}px) scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.cobaltSoft,
          border: `3.5px solid ${PALETTE.borderDark}`,
          borderRadius: 30,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
          Naya Paisa → Company Capital
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <div style={{ backgroundColor: PALETTE.surface, border: `3px solid ${PALETTE.borderDark}`, borderRadius: 20, padding: "22px 28px", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cobalt }}>
            Fresh Issue
          </div>
          <div style={{ flex: 1, height: 18, backgroundColor: PALETTE.surface, borderRadius: 99, border: `2px solid ${PALETTE.borderDark}`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: flowX, top: 2, width: 56, height: 10, borderRadius: 99, backgroundColor: PALETTE.cobalt }} />
          </div>
          <div style={{ backgroundColor: PALETTE.cobalt, color: PALETTE.surface, border: `3px solid ${PALETTE.borderDark}`, borderRadius: 20, padding: "22px 28px", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700 }}>
            Lending Arm
          </div>
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Ye paisa company ke kaam aur growth mein jayega.
        </div>
      </div>
    </div>
  );
};
