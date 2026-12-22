import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitFontSize, SfxAt, useWordTrigger } from "../motion";

export const HookQuestionBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame, true);
  if (!visible) return null;

  const title = "3 BADE IPOS: PAISA KAHAN JAYEGA?";
  const headSize = fitFontSize(title, FONT_HEADING, 800, 900, 62, 44);
  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.015;
  const barW = interpolate(elapsed, [0, 20], [35, 100], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="HookQuestionBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 196,
        transform: `scale(${settleScale * pulse})`,
        transformOrigin: "30% 25%",
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 28,
          padding: "24px 40px",
          boxShadow: `8px 8px 0px ${PALETTE.cobalt}`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              backgroundColor: PALETTE.vermilion,
              color: PALETTE.surface,
              fontFamily: FONT_BODY,
              fontSize: 24,
              fontWeight: 700,
              padding: "6px 18px",
              borderRadius: 999,
            }}
          >
            DEC 10–11 • MAINBOARD IPOS
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.cobalt }}>
            RHP REALITY
          </span>
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: headSize,
            fontWeight: 800,
            color: PALETTE.ink,
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
        <div style={{ width: "100%", height: 8, backgroundColor: PALETTE.cobaltSoft, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ width: `${barW}%`, height: "100%", backgroundColor: PALETTE.cobalt }} />
        </div>
      </div>
    </div>
  );
};
