import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const Karz4258Speedometer: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="Karz4258Speedometer"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="ding.mp3"
    style={{ top: 244, left: 0, width: 984, height: 616 }}
  >
    {({ elapsed }) => {
      const val = Math.round(useAnimatedCounter(elapsed, 1873, 4258, 28));
      const angle = interpolate(elapsed, [0, 28], [-78, 72], { extrapolateRight: "clamp" });
      return (
        <EditorialCard accent={PALETTE.flame} shadowColor={PALETTE.flame} style={{ height: "100%", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
            TOTAL BORROWINGS (SEP 2026)
          </div>

          <svg width="520" height="270" viewBox="0 0 520 270">
            <path d="M 60 230 A 200 200 0 0 1 460 230" fill="none" stroke={PALETTE.bgTint} strokeWidth="36" strokeLinecap="round" />
            <path d="M 60 230 A 200 200 0 0 1 460 230" fill="none" stroke={PALETTE.flame} strokeWidth="36" strokeLinecap="round" strokeDasharray="480 630" />
            <g transform={`translate(260, 230) rotate(${angle})`}>
              <polygon points="-10,0 10,0 0,-165" fill={PALETTE.borderInk} />
            </g>
            <circle cx="260" cy="230" r="24" fill={PALETTE.flame} stroke={PALETTE.borderInk} strokeWidth="5" />
          </svg>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.flame, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
              ₹{val.toLocaleString("en-IN")} Cr
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink, marginTop: 10 }}>
              FY25: ₹1,873 Cr ➔ Sep 2026: ₹4,258 Cr
            </div>
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
