import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useCountUpValue, useWordTrigger } from "../motion";

export const Fresh750CroreOdometer: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const val = useCountUpValue(elapsed, 120, 750, 22);

  return (
    <div
      data-el="Fresh750CroreOdometer"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 315,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 30,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: `10px 10px 0px ${PALETTE.cobalt}`,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cobalt }}>
          FIBE • COMPANY KE KAAM AAYEGA
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span
            style={{
              fontFamily: FONT_HEADING,
              fontSize: 94,
              fontWeight: 800,
              color: PALETTE.ink,
              fontVariantNumeric: "tabular-nums",
              lineHeight: 1,
            }}
          >
            ₹{val}
          </span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.cobalt }}>
            CRORE
          </span>
        </div>
      </div>
    </div>
  );
};
