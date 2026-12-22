import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useCountUpValue, useWordTrigger } from "../motion";

export const DebtGauge75Tower: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUpValue(elapsed, 0, 75, 24);

  return (
    <div
      data-el="DebtGauge75Tower"
      style={{
        position: "absolute",
        top: 190,
        left: 0,
        width: 480,
        height: 835,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 32,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: `10px 10px 0px ${PALETTE.vermilion}`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 90, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums" }}>
          {pct}%
        </div>

        <div
          style={{
            width: 140,
            height: 460,
            backgroundColor: PALETTE.vermilionSoft,
            border: `4px solid ${PALETTE.borderDark}`,
            borderRadius: 70,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <div style={{ width: "100%", height: `${pct}%`, backgroundColor: PALETTE.vermilion }} />
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink, textAlign: "center" }}>
          PURANA KARZ CHUKAYEGA
        </div>
      </div>
    </div>
  );
};
