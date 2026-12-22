import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const LoopHookTeaser: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="LoopHookTeaser"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="whoosh.mp3"
    style={{ top: 816, left: 0, width: 984, height: 250 }}
  >
    {() => (
      <div
        style={{
          height: "100%",
          backgroundColor: PALETTE.bgTint,
          border: `4px solid ${PALETTE.borderInk}`,
          borderRadius: 28,
          padding: "28px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.royal }}>
            ↻ WATCH AGAIN
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink, marginTop: 6 }}>
            99% Bina Girvi Loan, Par Munafa Dugna?
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.royal }}>↺</div>
      </div>
    )}
  </WordRevealBox>
);
