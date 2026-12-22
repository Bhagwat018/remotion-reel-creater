import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const Profit2xMultiplierBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="Profit2xMultiplierBadge"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="pop.mp3"
    style={{ top: 296, left: 0, width: 390, height: 772 }}
  >
    {({ elapsed }) => {
      const rot = (elapsed * 0.9) % 360;
      return (
        <EditorialCard accent={PALETTE.emerald} shadowColor={PALETTE.emerald} style={{ height: "100%", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.emerald }}>GROWTH RATE</div>

          <div style={{ position: "relative", width: 250, height: 250, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="250" height="250" viewBox="0 0 250 250" style={{ transform: `rotate(${rot}deg)` }}>
              <circle cx="125" cy="125" r="106" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="6" strokeDasharray="18 10" />
            </svg>
            <div style={{ position: "absolute", fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 800, color: PALETTE.emerald }}>
              2X
            </div>
          </div>

          <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink }}>
            126% YoY Jump
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
