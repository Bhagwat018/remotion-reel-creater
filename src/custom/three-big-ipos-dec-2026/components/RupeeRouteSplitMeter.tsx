import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const RupeeRouteSplitMeter: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const slideX = interpolate(elapsed, [0, 12], [-50, 0], { extrapolateRight: "clamp" });
  const splitPct = interpolate(elapsed, [0, 22], [20, 68], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="RupeeRouteSplitMeter"
      style={{
        position: "absolute",
        top: 612,
        left: 0,
        width: 984,
        height: 210,
        transform: `translateX(${slideX}px) scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" volume={0.12} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `3.5px solid ${PALETTE.borderDark}`,
          borderRadius: 26,
          padding: "30px 40px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          height: "100%",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 700, color: PALETTE.cobalt }}>
            Company Growth
          </span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 700, color: PALETTE.vermilion }}>
            Karz + Purane Malik
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 36,
            borderRadius: 99,
            backgroundColor: PALETTE.cobaltSoft,
            overflow: "hidden",
            display: "flex",
            border: `2.5px solid ${PALETTE.borderDark}`,
          }}
        >
          <div style={{ width: `${100 - splitPct}%`, backgroundColor: PALETTE.cobalt }} />
          <div style={{ width: `${splitPct}%`, backgroundColor: PALETTE.vermilion }} />
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Aapka paisa kis raste ja raha hai?
        </div>
      </div>
    </div>
  );
};
