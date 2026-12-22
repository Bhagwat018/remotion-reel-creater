import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const CompanyWorkBadgeStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="CompanyWorkBadgeStrip"
      style={{
        position: "absolute",
        top: 760,
        left: 0,
        width: 984,
        height: 270,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `3.5px solid ${PALETTE.borderDark}`,
          borderRadius: 28,
          padding: 40,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
            53% Fresh Capital
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>
            Baki ka hissa kahan jayega?
          </div>
        </div>
        <div style={{ width: 92, height: 92, borderRadius: "50%", backgroundColor: PALETTE.violetSoft, border: `3px solid ${PALETTE.violet}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.violet }}>
          →
        </div>
      </div>
    </div>
  );
};
