import React from "react";
import { interpolate } from "remotion";
import { SfxHit, fitFontSize, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NineFifteenClockHero");

export const NineFifteenClockHero: React.FC = () => {
  const { visible, elapsed, settleScale } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame, true);
  if (!visible) return null;

  const headline = "9:15 SE PEHLE?";
  const headSize = fitFontSize(headline, FONT_HEADING, 800, 620, 68, 44);
  const floatY = Math.sin(elapsed * 0.12) * 7;
  const minuteAngle = interpolate(elapsed, [0, 35], [-18, 90], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="NineFifteenClockHero"
      style={{
        position: "absolute",
        top: 364,
        left: SAFE.left,
        width: 630,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        boxShadow: "0 14px 36px rgba(20, 27, 45, 0.10)",
        transform: `scale(${settleScale}) translateY(${floatY}px)`,
        transformOrigin: "left top",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <svg width="96" height="96" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="42" fill={PALETTE.tangerineSoft} stroke={PALETTE.tangerine} strokeWidth="5" />
          <circle cx="48" cy="48" r="6" fill={PALETTE.ink} />
          <line x1="48" y1="48" x2="48" y2="24" stroke={PALETTE.ink} strokeWidth="5" strokeLinecap="round" />
          <line
            x1="48"
            y1="48"
            x2={48 + Math.cos((minuteAngle * Math.PI) / 180) * 26}
            y2={48 + Math.sin((minuteAngle * Math.PI) / 180) * 26}
            stroke={PALETTE.tangerine}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerine }}>
            MORNING BELL
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.ink, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
            9:15
          </div>
        </div>
      </div>
      <div style={{ marginTop: 18, fontFamily: FONT_HEADING, fontSize: headSize, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.08 }}>
        {headline}
      </div>
    </div>
  );
};
