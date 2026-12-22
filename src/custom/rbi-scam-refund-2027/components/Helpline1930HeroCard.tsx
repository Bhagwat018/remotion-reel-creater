import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const Helpline1930HeroCard: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 621,
  triggerFrame = 621,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.24) * 0.02;

  return (
    <div
      data-el="Helpline1930HeroCard"
      style={{
        position: "absolute",
        top: 390,
        left: 0,
        right: 0,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.vermilion} bg={PALETTE.cardBg} style={{ height: 610, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", textAlign: "center" }}>
        <div style={{ backgroundColor: PALETTE.vermilionSoft, color: PALETTE.vermilion, border: `3px solid ${PALETTE.vermilion}`, borderRadius: 999, padding: "10px 28px", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, letterSpacing: TYPE_SCALE.tracking }}>
          NATIONAL CYBER HELPLINE
        </div>

        <div style={{ fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums", lineHeight: 1.0 }}>
          1930
        </div>

        <div style={{ width: "100%", display: "flex", gap: 20 }}>
          <div style={{ flex: 1, backgroundColor: PALETTE.jade, color: "#FFFFFF", borderRadius: 20, padding: "20px 24px", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800 }}>
            TURANT CALL KARO
          </div>
          <div style={{ flex: 1, backgroundColor: PALETTE.bgPeriwinkle, border: `3px solid ${PALETTE.borderDark}`, color: PALETTE.ink, borderRadius: 20, padding: "20px 24px", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700 }}>
            cybercrime.gov.in
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
