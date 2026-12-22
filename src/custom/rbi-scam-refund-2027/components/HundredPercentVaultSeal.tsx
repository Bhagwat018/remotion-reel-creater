import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useCountUp, useWordTrigger } from "../motion";

export const HundredPercentVaultSeal: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 882,
  triggerFrame = 895,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUp(elapsed, 0, 100, 18);

  return (
    <div
      data-el="HundredPercentVaultSeal"
      style={{
        position: "absolute",
        top: 420,
        right: 0,
        width: 420,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.jade} bg={PALETTE.jadeSoft} style={{ height: 640, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>
          REFUND GUARANTEE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
          {pct}%
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.jade }}>
          POORA WAPAS
        </div>
        <div style={{ backgroundColor: PALETTE.jade, color: "#FFFFFF", borderRadius: 16, padding: "12px 24px", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700 }}>
          ZERO LIABILITY
        </div>
      </ShieldCardFrame>
    </div>
  );
};
