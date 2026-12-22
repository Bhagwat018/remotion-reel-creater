import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, PillTag, WordRevealBox } from "./MotionPrimitives";

export const Dec10CalendarTear: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="Dec10CalendarTear"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="page-turn.wav"
    style={{ top: 12, left: 0, width: 454, height: 836 }}
  >
    {({ elapsed }) => {
      const flip = interpolate(elapsed, [0, 18], [-10, 0], { extrapolateRight: "clamp" });
      return (
        <EditorialCard
          accent={PALETTE.royal}
          shadowColor={PALETTE.royal}
          style={{ height: "100%", justifyContent: "space-between", transform: `rotate(${flip * 0.2}deg)` }}
        >
          <PillTag text="IPO DATES" bg={PALETTE.royalSoft} color={PALETTE.royal} maxWidth={320} />

          <div
            style={{
              backgroundColor: PALETTE.bgTint,
              border: `3px solid ${PALETTE.borderInk}`,
              borderRadius: 24,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                backgroundColor: PALETTE.royal,
                color: PALETTE.surface,
                padding: "16px 24px",
                fontFamily: FONT_HEADING,
                fontSize: 30,
                fontWeight: 800,
                textAlign: "center",
              }}
            >
              DECEMBER 2026
            </div>
            <div style={{ padding: "36px 24px", textAlign: "center" }}>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 800, color: PALETTE.ink, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                10–14
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.royal, marginTop: 14 }}>
                5-Day Bidding Window
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: PALETTE.emeraldSoft, borderRadius: 18, padding: "20px 24px", border: `2px solid ${PALETTE.emerald}` }}>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.emerald }}>
              Allotment: 15 Dec
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
              Listing: 17 Dec (BSE / NSE)
            </div>
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
