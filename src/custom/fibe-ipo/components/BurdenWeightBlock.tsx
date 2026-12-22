import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const BurdenWeightBlock: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="BurdenWeightBlock"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="click.mp3"
    style={{ top: 882, left: 0, width: 984, height: 186 }}
  >
    {() => (
      <div
        style={{
          height: "100%",
          backgroundColor: PALETTE.flameSoft,
          border: `4px solid ${PALETTE.flame}`,
          borderRadius: 28,
          padding: "24px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.flame }}>
            KARZ KA BOJH
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
            Rate hikes can squeeze lending margins
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.flame }}>
          16.5× PAT
        </div>
      </div>
    )}
  </WordRevealBox>
);
