import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const KeepAwayZoneBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.18) * 3;

  return (
    <div
      data-el="KeepAwayZoneBar"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.vermilion}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilion }}>
          SMART STEP #2
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
          Press, Gas Ya Car Dashboard Se Door Rakhein
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, backgroundColor: PALETTE.vermilion, color: PALETTE.card, padding: "14px 24px", borderRadius: 16 }}>
        NO HEAT
      </div>
    </div>
  );
};
