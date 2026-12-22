import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const PrimaryRhpSourceChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="PrimaryRhpSourceChip"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="none"
    style={{ top: 650, right: 0, width: 478, height: 416 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.emerald} bg={PALETTE.emeraldSoft} style={{ height: "100%", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.emerald }}>VERIFIED DATA</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
          RHP & SEBI
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.ink }}>
          Source: Fibe RHP / NSE / BSE (Dec 2026)
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
