import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const CarelessFriendBubble: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1035,
  triggerFrame = 1045,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const floatY = Math.sin(elapsed * 0.14) * 5;

  return (
    <div
      data-el="CarelessFriendBubble"
      style={{
        position: "absolute",
        top: 632,
        left: 0,
        right: 0,
        transform: `translateY(${interpolate(spr, [0, 1], [100, 0]) + floatY}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <ShieldCardFrame accent={PALETTE.tangerine} style={{ height: 420, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", backgroundColor: PALETTE.tangerineSoft, border: `3px solid ${PALETTE.borderDark}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 800, color: PALETTE.tangerine }}>
            D
          </div>
          <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.inkMuted }}>
            Dost Jo Har Link Kholta Hai
          </span>
        </div>

        <div style={{ backgroundColor: PALETTE.bgApricot, border: `3px solid ${PALETTE.tangerine}`, borderRadius: 22, padding: "24px 30px" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
            "Bhai free gift link aaya hai, click karu?"
          </div>
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.vermilion }}>
          ALERT: LINK KHOLNE SE PEHLE BHEJO!
        </div>
      </ShieldCardFrame>
    </div>
  );
};
