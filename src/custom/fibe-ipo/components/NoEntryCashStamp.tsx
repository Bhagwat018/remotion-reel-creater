import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const NoEntryCashStamp: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="NoEntryCashStamp"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="click.mp3"
    style={{ top: 870, left: 0, width: 984, height: 196 }}
  >
    {({ elapsed }) => {
      const shake = elapsed < 8 ? Math.sin(elapsed * 2.5) * 6 : 0;
      const slamScale = interpolate(elapsed, [0, 8], [1.22, 1], { extrapolateRight: "clamp" });
      return (
        <div
          style={{
            height: "100%",
            backgroundColor: PALETTE.surfaceWarm,
            border: `5px solid ${PALETTE.flame}`,
            borderRadius: 30,
            boxShadow: `10px 10px 0px ${PALETTE.flame}`,
            padding: "24px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${shake}px) scale(${slamScale})`,
            boxSizing: "border-box",
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.flame }}>
              COMPANY MEIN NAHI LAGEGA
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
              Nearly half goes straight to old owners
            </div>
          </div>
          <div style={{ border: `4px solid ${PALETTE.flame}`, borderRadius: 16, padding: "10px 22px", fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.flame, transform: "rotate(-4deg)" }}>
            ~47% OFS
          </div>
        </div>
      );
    }}
  </WordRevealBox>
);
