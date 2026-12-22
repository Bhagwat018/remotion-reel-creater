import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { PulsingOrbDot, WordRevealBox } from "./MotionPrimitives";

export const IpoOpenGateBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="IpoOpenGateBadge"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="ding.mp3"
    style={{ top: 870, left: 0, width: 984, height: 196 }}
  >
    {() => (
      <div
        style={{
          height: "100%",
          backgroundColor: PALETTE.emerald,
          color: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderInk}`,
          boxShadow: `10px 10px 0px ${PALETTE.borderInk}`,
          padding: "28px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <PulsingOrbDot color={PALETTE.ochreSoft} size={22} />
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800 }}>
              FIBE IPO KHULEGA
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, opacity: 0.92 }}>
              10 Dec Open • 14 Dec Close
            </div>
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, backgroundColor: PALETTE.surface, color: PALETTE.emerald, padding: "14px 28px", borderRadius: 18 }}>
          BSE / NSE
        </div>
      </div>
    )}
  </WordRevealBox>
);
