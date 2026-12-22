import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const MunafaVoteBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="MunafaVoteBar"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="ding.mp3"
    style={{ top: 296, left: 0, width: 984, height: 372 }}
  >
    {({ elapsed }) => {
      const w = interpolate(elapsed, [0, 22], [12, 68], { extrapolateRight: "clamp" });
      return (
        <EditorialCard accent={PALETTE.emerald} bg={PALETTE.emeraldSoft} style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.emerald }}>
              1. ₹257 Cr Munafa (2X)
            </div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
              Growth Focus
            </div>
          </div>
          <div style={{ height: 36, borderRadius: 999, backgroundColor: PALETTE.surface, border: `3px solid ${PALETTE.borderInk}`, overflow: "hidden" }}>
            <div style={{ width: `${w}%`, height: "100%", backgroundColor: PALETTE.emerald }} />
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
            ₹10,854 Cr AUM + 99.4% collections
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
