import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useCountUp, useWordTrigger } from "../motion";

export const Cap25kRulerBar: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 438,
  triggerFrame = 454,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const capVal = useCountUp(elapsed, 0, 25000, 22);
  const fillPct = interpolate(capVal, [0, 25000], [8, 72]);

  return (
    <div
      data-el="Cap25kRulerBar"
      style={{
        position: "absolute",
        top: 516,
        left: 0,
        right: 0,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.tangerine} bg={PALETTE.cardBg} style={{ height: 500, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerine }}>
              MAXIMUM REFUND CAP
            </div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 90, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums", lineHeight: 1.05, marginTop: 10 }}>
              ₹{capVal.toLocaleString("en-IN")}
            </div>
          </div>
          <div style={{ backgroundColor: PALETTE.vermilionSoft, color: PALETTE.vermilion, border: `3px solid ${PALETTE.vermilion}`, borderRadius: 18, padding: "14px 26px", fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800 }}>
            STOP WALL
          </div>
        </div>

        {/* Ruler bar hitting cap wall */}
        <div>
          <div style={{ height: 52, borderRadius: 26, backgroundColor: PALETTE.bgPeriwinkle, border: `3.5px solid ${PALETTE.borderDark}`, position: "relative", overflow: "hidden" }}>
            <div style={{ width: `${fillPct}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.cerulean}, ${PALETTE.tangerine})`, borderRadius: 22 }} />
            <div style={{ position: "absolute", left: "72%", top: 0, bottom: 0, width: 8, backgroundColor: PALETTE.vermilion }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.inkMuted, marginTop: 14 }}>
            <span>₹0</span>
            <span style={{ color: PALETTE.vermilion }}>₹25,000 CEILING</span>
            <span>₹50,000</span>
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
