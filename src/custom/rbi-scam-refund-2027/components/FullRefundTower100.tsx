import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useCountUp, useWordTrigger } from "../motion";

export const FullRefundTower100: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 735,
  triggerFrame = 772,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUp(elapsed, 0, 100, 20);

  return (
    <div
      data-el="FullRefundTower100"
      style={{
        position: "absolute",
        top: 520,
        right: 0,
        width: 474,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.jade} bg={PALETTE.jadeSoft} style={{ height: 495, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>
          POORA REFUND
        </div>

        <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
          {pct}%
        </div>

        {/* Rising Emerald Bar */}
        <div style={{ height: 34, borderRadius: 17, backgroundColor: "#FFFFFF", border: `3px solid ${PALETTE.borderDark}`, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", backgroundColor: PALETTE.jade }} />
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          Poora Paisa Wapas Milega
        </div>
      </ShieldCardFrame>
    </div>
  );
};
