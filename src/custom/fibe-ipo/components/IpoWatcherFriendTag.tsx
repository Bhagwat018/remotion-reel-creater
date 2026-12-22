import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const IpoWatcherFriendTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="IpoWatcherFriendTag"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="pop.mp3"
    style={{ top: 844, left: 0, width: 984, height: 224 }}
  >
    {() => (
      <div
        style={{
          height: "100%",
          backgroundColor: PALETTE.ochreSoft,
          border: `4px solid ${PALETTE.borderInk}`,
          borderRadius: 28,
          padding: "26px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
            Save & Forward Now
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
            10–14 Dec Fibe IPO DatesYaad Rakhein
          </div>
        </div>
        <div style={{ backgroundColor: PALETTE.royal, color: PALETTE.surface, borderRadius: 18, padding: "14px 28px", fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800 }}>
          SEND ↗
        </div>
      </div>
    )}
  </WordRevealBox>
);
