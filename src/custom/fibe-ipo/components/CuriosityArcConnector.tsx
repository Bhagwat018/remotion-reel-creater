import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const CuriosityArcConnector: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="CuriosityArcConnector"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="whoosh.mp3"
    style={{ top: 918, left: 0, width: 984, height: 152 }}
  >
    {({ elapsed }) => {
      const dashOffset = -(elapsed * 4) % 48;
      return (
        <div
          style={{
            height: "100%",
            backgroundColor: PALETTE.ink,
            color: PALETTE.surface,
            borderRadius: 28,
            border: `4px solid ${PALETTE.borderInk}`,
            padding: "24px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            boxSizing: "border-box",
          }}
        >
          <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.flameSoft }}>
            High Risk Book
          </span>
          <svg width="280" height="44" viewBox="0 0 280 44">
            <line
              x1="10"
              y1="22"
              x2="246"
              y2="22"
              stroke={PALETTE.ochreSoft}
              strokeWidth="6"
              strokeDasharray="14 10"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
            <polygon points="266,22 242,10 242,34" fill={PALETTE.ochreSoft} />
          </svg>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.emeraldSoft }}>
            Asli Sach Aage!
          </div>
        </div>
      );
    }}
  </WordRevealBox>
);
