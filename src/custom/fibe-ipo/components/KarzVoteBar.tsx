import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const KarzVoteBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="KarzVoteBar"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="switch.wav"
    style={{ top: 692, left: 0, width: 984, height: 374 }}
  >
    {({ elapsed }) => {
      const w = interpolate(elapsed, [0, 22], [10, 58], { extrapolateRight: "clamp" });
      return (
        <EditorialCard accent={PALETTE.flame} bg={PALETTE.flameSoft} style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.flame }}>
              2. ₹4,258 Cr Karz
            </div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
              Risk Focus
            </div>
          </div>
          <div style={{ height: 36, borderRadius: 999, backgroundColor: PALETTE.surface, border: `3px solid ${PALETTE.borderInk}`, overflow: "hidden" }}>
            <div style={{ width: `${w}%`, height: "100%", backgroundColor: PALETTE.flame }} />
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
            ~99% unsecured + 1.56% atka loan
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
