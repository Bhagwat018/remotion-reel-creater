import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, FitHeading, WordRevealBox } from "./MotionPrimitives";

export const SharePaperPlaneCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="SharePaperPlaneCard"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="whoosh.mp3"
    style={{ top: 302, left: 0, width: 984, height: 520 }}
  >
    {({ elapsed }) => {
      const flyX = interpolate(elapsed, [0, 26], [-40, 40], { extrapolateRight: "clamp" });
      const flyY = Math.sin(elapsed * 0.2) * 8;
      return (
        <EditorialCard accent={PALETTE.royal} bg={PALETTE.royal} shadowColor={PALETTE.borderInk} style={{ height: "100%", justifyContent: "space-between", color: PALETTE.surface }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.royalSoft }}>
            SHARE THIS FACT-CHECK
          </div>

          <FitHeading text="Ye Us Dost Ko Bhejo" maxWidth={880} maxSize={64} minSize={48} color={PALETTE.surface} />

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ochreSoft }}>
              Jo Naye IPO Dekhta Hai ↗
            </div>
            <svg width="160" height="120" viewBox="0 0 160 120" style={{ transform: `translate(${flyX}px, ${flyY}px)` }}>
              <polygon points="14,64 146,18 98,108 72,72" fill={PALETTE.ochreSoft} stroke={PALETTE.borderInk} strokeWidth="4" />
              <line x1="72" y1="72" x2="146" y2="18" stroke={PALETTE.royal} strokeWidth="4" />
            </svg>
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
