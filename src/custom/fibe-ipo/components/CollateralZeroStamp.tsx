import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { EditorialCard, PillTag, WordRevealBox } from "./MotionPrimitives";

export const CollateralZeroStamp: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="CollateralZeroStamp"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="pop.mp3"
    style={{ top: 486, left: 0, width: 476, height: 410 }}
  >
    {({ elapsed }) => {
      const pct = Math.round(useAnimatedCounter(elapsed, 40, 99, 22));
      const wobble = Math.sin(elapsed * 0.2) * 3;
      return (
        <EditorialCard
          accent={PALETTE.flame}
          shadowColor={PALETTE.flame}
          bg={PALETTE.surfaceWarm}
          style={{ height: "100%", justifyContent: "space-between" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <PillTag text="NO COLLATERAL" bg={PALETTE.flameSoft} color={PALETTE.flame} maxWidth={300} />
            <svg width="68" height="68" viewBox="0 0 68 68" style={{ transform: `rotate(${wobble}deg)` }}>
              <path d="M22 30 V20 A12 12 0 0 1 46 18" fill="none" stroke={PALETTE.flame} strokeWidth="6" strokeLinecap="round" />
              <rect x="14" y="30" width="40" height="30" rx="8" fill={PALETTE.flame} />
              <circle cx="34" cy="45" r="5" fill={PALETTE.surface} />
            </svg>
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.flame, lineHeight: 0.96, fontVariantNumeric: "tabular-nums" }}>
            ~{pct}%
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
            Bina Girvi Wale Loan
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
