import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const AsliKagazHeaderTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideX = interpolate(elapsed, [0, 12], [40, 0], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="AsliKagazHeaderTag"
      style={{
        position: "absolute",
        top: 0,
        right: -48,
        width: 740,
        height: 120,
        transform: `translateX(${slideX}px) scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.violet,
          color: PALETTE.surface,
          borderRadius: "999px 0 0 999px",
          padding: "28px 72px 28px 44px",
          fontFamily: FONT_BODY,
          fontSize: 32,
          fontWeight: 700,
          border: `3.5px solid ${PALETTE.borderDark}`,
          textAlign: "right",
        }}
      >
        PAR ASLI KAGAZ (RHP) MEIN...
      </div>
    </div>
  );
};
