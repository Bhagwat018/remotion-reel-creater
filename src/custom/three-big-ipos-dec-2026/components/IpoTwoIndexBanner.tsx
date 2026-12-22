import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const IpoTwoIndexBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="IpoTwoIndexBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 120,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.violet,
          color: PALETTE.surface,
          borderRadius: 24,
          border: `3.5px solid ${PALETTE.borderDark}`,
          padding: "24px 36px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800 }}>
          IPO #2 • DOOSRA IPO
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, backgroundColor: "rgba(255,255,255,0.2)", padding: "6px 18px", borderRadius: 99 }}>
          HOSPITALITY
        </span>
      </div>
    </div>
  );
};
