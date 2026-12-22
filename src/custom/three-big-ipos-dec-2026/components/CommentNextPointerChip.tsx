import React from "react";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const CommentNextPointerChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const bounceY = Math.sin(elapsed * 0.25) * 8;

  return (
    <div data-el="CommentNextPointerChip" style={{ position: "absolute", top: 785, left: 100, width: 784, height: 245, transform: `translateY(${bounceY}px) scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.violet, color: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 36, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800 }}>
        COMMENT MEIN BATAO 👇
      </div>
    </div>
  );
};
