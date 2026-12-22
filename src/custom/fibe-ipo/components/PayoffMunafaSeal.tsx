import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const PayoffMunafaSeal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="PayoffMunafaSeal"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="pop.mp3"
    style={{ top: 870, left: 0, width: 984, height: 198 }}
  >
    {() => (
      <div
        style={{
          height: "100%",
          backgroundColor: PALETTE.emerald,
          color: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderInk}`,
          padding: "24px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800 }}>
            ISLIYE MUNAFA BANA
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600 }}>
            High volume + tight collection cycle
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800 }}>✓ 2X</div>
      </div>
    )}
  </WordRevealBox>
);
