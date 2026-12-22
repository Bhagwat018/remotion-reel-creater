import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { EditorialCard, PillTag, WordRevealBox } from "./MotionPrimitives";

export const OfsSliceGauge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="OfsSliceGauge"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="switch.wav"
    style={{ top: 12, left: 0, width: 576, height: 836 }}
  >
    {({ elapsed }) => {
      const val = Math.round(useAnimatedCounter(elapsed, 0, 668, 24));
      const pct = interpolate(elapsed, [0, 24], [0, 47], { extrapolateRight: "clamp" });
      const radius = 128;
      const circ = 2 * Math.PI * radius;
      const strokeOff = circ * (1 - pct / 100);
      return (
        <EditorialCard accent={PALETTE.flame} shadowColor={PALETTE.flame} style={{ height: "100%", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ alignSelf: "flex-start" }}>
            <PillTag text="OFFER FOR SALE (OFS)" bg={PALETTE.flameSoft} color={PALETTE.flame} maxWidth={420} />
          </div>

          <div style={{ position: "relative", width: 320, height: 320, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="320" height="320" viewBox="0 0 320 320">
              <circle cx="160" cy="160" r={radius} fill="none" stroke={PALETTE.bgTint} strokeWidth="36" />
              <circle
                cx="160"
                cy="160"
                r={radius}
                fill="none"
                stroke={PALETTE.flame}
                strokeWidth="36"
                strokeDasharray={circ}
                strokeDashoffset={strokeOff}
                strokeLinecap="round"
                transform="rotate(-90 160 160)"
              />
            </svg>
            <div style={{ position: "absolute", textAlign: "center" }}>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.flame, fontVariantNumeric: "tabular-nums" }}>
                ~₹{val}
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>Crore Exit</div>
            </div>
          </div>

          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink, textAlign: "center" }}>
            Purane Investors Ko Jayega (~{Math.round(pct)}%)
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
