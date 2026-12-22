import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const Pat257SurgeTower: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="Pat257SurgeTower"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="ding.mp3"
    style={{ top: 296, right: 0, width: 570, height: 772 }}
  >
    {({ elapsed }) => {
      const val = Math.round(useAnimatedCounter(elapsed, 114, 257, 22));
      const barH = interpolate(elapsed, [0, 22], [140, 320], { extrapolateRight: "clamp" });
      return (
        <EditorialCard accent={PALETTE.emerald} shadowColor={PALETTE.emerald} style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 800, color: PALETTE.emerald, fontVariantNumeric: "tabular-nums" }}>
              ₹{val} Cr
            </div>
            <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>FY26 PAT</span>
          </div>

          <svg width="480" height="360" viewBox="0 0 480 360">
            <rect x="65" y="190" width="120" height="150" rx="16" fill={PALETTE.bgTint} stroke={PALETTE.borderInk} strokeWidth="4" />
            <text x="125" y="175" textAnchor="middle" fontFamily={FONT_HEADING} fontSize="28" fontWeight="800" fill={PALETTE.muted}>
              ₹114 Cr
            </text>
            <text x="125" y="275" textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="700" fill={PALETTE.ink}>
              FY25
            </text>

            <rect x="275" y={340 - barH} width="120" height={barH} rx="16" fill={PALETTE.emerald} stroke={PALETTE.borderInk} strokeWidth="4" />
            <text x="335" y={325 - barH} textAnchor="middle" fontFamily={FONT_HEADING} fontSize="30" fontWeight="800" fill={PALETTE.emerald}>
              ₹{val} Cr
            </text>
            <text x="335" y="275" textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="700" fill={PALETTE.surface}>
              FY26
            </text>
          </svg>

          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
            Net profit more than doubled in 1 year
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
