import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const RupeePoolSeal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="RupeePoolSeal"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="pop.mp3"
    style={{ top: 870, left: 0, width: 984, height: 196 }}
  >
    {({ elapsed }) => {
      const spin = (elapsed * 1.5) % 360;
      return (
        <div
          style={{
            height: "100%",
            backgroundColor: PALETTE.ink,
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
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: `rotate(${spin}deg)` }}>
              <circle cx="36" cy="36" r="28" fill="none" stroke={PALETTE.ochreSoft} strokeWidth="6" strokeDasharray="18 10" />
              <circle cx="36" cy="36" r="14" fill={PALETTE.royal} />
            </svg>
            <div>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800 }}>
                Ab Asli Twist Dekho
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ochreSoft }}>
                Ye paisa kisko ja raha hai?
              </div>
            </div>
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.flameSoft }}>
            OFS SPLIT →
          </div>
        </div>
      );
    }}
  </WordRevealBox>
);
