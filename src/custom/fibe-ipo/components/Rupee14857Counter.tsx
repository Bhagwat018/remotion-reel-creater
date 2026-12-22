import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { WordRevealBox } from "./MotionPrimitives";

export const Rupee14857Counter: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="Rupee14857Counter"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="ding.mp3"
    style={{ top: 870, left: 0, width: 984, height: 198 }}
  >
    {({ elapsed }) => {
      const val = Math.round(useAnimatedCounter(elapsed, 0, 14857, 22));
      return (
        <div
          style={{
            height: "100%",
            backgroundColor: PALETTE.royal,
            color: PALETTE.surface,
            borderRadius: 30,
            border: `4px solid ${PALETTE.borderInk}`,
            boxShadow: `10px 10px 0px ${PALETTE.borderInk}`,
            padding: "24px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.royalSoft }}>
              EK LOT KA AMOUNT
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, opacity: 0.92 }}>
              Minimum Retail Entry
            </div>
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 82, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
            ₹{val.toLocaleString("en-IN")}
          </div>
        </div>
      );
    }}
  </WordRevealBox>
);
