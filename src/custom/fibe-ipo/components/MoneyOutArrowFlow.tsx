import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const MoneyOutArrowFlow: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="MoneyOutArrowFlow"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="whoosh.mp3"
    style={{ top: 870, left: 0, width: 984, height: 196 }}
  >
    {({ elapsed }) => {
      const dash = -(elapsed * 5) % 44;
      return (
        <div
          style={{
            height: "100%",
            backgroundColor: PALETTE.flame,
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
            <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800 }}>
              ~₹668 Cr Cash Out
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, opacity: 0.94 }}>
              Selling Shareholders Le Jayenge
            </div>
          </div>
          <svg width="220" height="52" viewBox="0 0 220 52">
            <line
              x1="10"
              y1="26"
              x2="180"
              y2="26"
              stroke={PALETTE.surface}
              strokeWidth="8"
              strokeDasharray="16 10"
              strokeDashoffset={dash}
              strokeLinecap="round"
            />
            <polygon points="210,26 174,8 174,44" fill={PALETTE.surface} />
          </svg>
        </div>
      );
    }}
  </WordRevealBox>
);
