import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const FourDayWindowBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const days = ["10", "11", "12", "13", "14"];
  return (
    <WordRevealBox
      name="FourDayWindowBar"
      shotStart={shotStart}
      triggerFrame={triggerFrame}
      from="bottom"
      sfx="click.mp3"
      style={{ top: 586, right: 0, width: 504, height: 262 }}
    >
      {({ elapsed }) => {
        const activeIdx = Math.floor(interpolate(elapsed, [0, 34], [0, 5], { extrapolateRight: "clamp" }));
        return (
          <EditorialCard accent={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", padding: "28px 32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, color: PALETTE.ink }}>
                DEC BID DAYS
              </span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.royal }}>
                OPEN
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              {days.map((d, i) => {
                const active = i <= activeIdx;
                return (
                  <div
                    key={d}
                    style={{
                      flex: 1,
                      padding: "18px 4px",
                      borderRadius: 16,
                      textAlign: "center",
                      backgroundColor: active ? PALETTE.royal : PALETTE.bgTint,
                      color: active ? PALETTE.surface : PALETTE.muted,
                      border: `3px solid ${PALETTE.borderInk}`,
                      fontFamily: FONT_HEADING,
                      fontSize: 28,
                      fontWeight: 800,
                    }}
                  >
                    {d}
                  </div>
                );
              })}
            </div>
          </EditorialCard>
        );
      }}
    </WordRevealBox>
  );
};
