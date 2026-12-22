import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const SharePriceBandHeader: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="SharePriceBandHeader"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="top"
    sfx="pop.mp3"
    style={{ top: 12, left: 0, width: 984, height: 334 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.ochre} style={{ height: "100%", justifyContent: "space-between", padding: "34px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <PillTag text="EK SHARE KI KEEMAT" bg={PALETTE.ochreSoft} color={PALETTE.ochre} />
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
            Face Value: ₹5 / Share
          </span>
        </div>
        <FitHeading text="Price Band: ₹170 se ₹179" maxWidth={880} maxSize={64} minSize={48} />
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.royal }}>
          1 Equity Share Bidding Range (BSE & NSE)
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
