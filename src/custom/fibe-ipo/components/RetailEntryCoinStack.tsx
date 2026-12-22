import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const RetailEntryCoinStack: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="RetailEntryCoinStack"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="pop.mp3"
    style={{ top: 12, right: 0, width: 344, height: 836 }}
  >
    {({ elapsed }) => {
      const coins = [0, 1, 2, 3, 4, 5];
      const bob = Math.sin(elapsed * 0.16) * 6;
      return (
        <EditorialCard accent={PALETTE.emerald} bg={PALETTE.emeraldSoft} style={{ height: "100%", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.emerald }}>
            LOT STACK
          </div>

          <svg width="220" height="480" viewBox="0 0 220 480">
            {coins.map((idx) => {
              const appear = interpolate(elapsed - idx * 3, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const y = 390 - idx * 62 + bob * (idx / 5);
              return (
                <g key={idx} opacity={appear} transform={`translate(0, ${(1 - appear) * 24})`}>
                  <ellipse cx="110" cy={y + 22} rx="84" ry="22" fill={PALETTE.ochre} stroke={PALETTE.borderInk} strokeWidth="4" />
                  <ellipse cx="110" cy={y} rx="84" ry="22" fill={PALETTE.ochreSoft} stroke={PALETTE.borderInk} strokeWidth="4" />
                  <text x="110" y={y + 8} textAnchor="middle" fontFamily={FONT_HEADING} fontSize="26" fontWeight="800" fill={PALETTE.ink}>
                    ₹
                  </text>
                </g>
              );
            })}
          </svg>

          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
            83 Shares / Lot
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
