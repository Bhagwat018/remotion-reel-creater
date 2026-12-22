import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useCountUpValue, useWordTrigger } from "../motion";

export const Odometer3350CroreCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const val = useCountUpValue(elapsed, 500, 3350, 26);

  return (
    <div
      data-el="Odometer3350CroreCard"
      style={{
        position: "absolute",
        top: 0,
        left: 500,
        width: 484,
        height: 480,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.cobalt,
          color: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 30,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: `8px 8px 0px ${PALETTE.borderDark}`,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, opacity: 0.9 }}>
          OYO POORA ISSUE
        </div>
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 90, fontWeight: 800, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
            ₹{val}
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, marginTop: 8 }}>
            CRORE
          </div>
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, opacity: 0.92 }}>
          Sab naya paisa hai
        </div>
      </div>
    </div>
  );
};
