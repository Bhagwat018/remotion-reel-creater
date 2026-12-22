import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, PillTag, WordRevealBox } from "./MotionPrimitives";

export const ProfitDoubleRocket: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="ProfitDoubleRocket"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="ding.mp3"
    style={{ top: 486, right: 0, width: 476, height: 410 }}
  >
    {({ elapsed }) => {
      const lift = interpolate(elapsed, [0, 20], [16, 0], { extrapolateRight: "clamp" });
      return (
        <EditorialCard
          accent={PALETTE.emerald}
          shadowColor={PALETTE.emerald}
          bg={PALETTE.surface}
          style={{ height: "100%", justifyContent: "space-between" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <PillTag text="PROFIT JUMP" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} maxWidth={300} />
            <svg width="68" height="68" viewBox="0 0 68 68" style={{ transform: `translateY(${lift}px)` }}>
              <rect x="8" y="42" width="14" height="18" rx="4" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="3" />
              <rect x="27" y="28" width="14" height="32" rx="4" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="3" />
              <rect x="46" y="10" width="14" height="50" rx="4" fill={PALETTE.emerald} />
              <path d="M12 28 L34 14 L52 6" fill="none" stroke={PALETTE.emerald} strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.emerald, lineHeight: 0.96, fontVariantNumeric: "tabular-nums" }}>
            2X
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
            Munafa Dugna Kaise?
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
