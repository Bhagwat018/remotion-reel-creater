import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const FiftyPercentBoostSlider: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUpValue(elapsed, 0, 50, 26);
  const sliderW = interpolate(elapsed, [0, 26], [10, 82], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="FiftyPercentBoostSlider"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.forest}`,
          boxShadow: `8px 8px 0px ${PALETTE.forest}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 700, color: PALETTE.ink }}>
            Har Rajya Mein Hike
          </span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 82, fontWeight: 700, color: PALETTE.forest, fontVariantNumeric: "tabular-nums" }}>
            +{pct}%
          </span>
        </div>

        <div style={{ position: "relative", height: 42, borderRadius: 999, backgroundColor: PALETTE.bgAlt, border: `3px solid ${PALETTE.borderDark}` }}>
          <div style={{ width: `${sliderW}%`, height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${PALETTE.marigold}, ${PALETTE.forest})` }} />
          <div
            style={{
              position: "absolute",
              left: `calc(${sliderW}% - 26px)`,
              top: -8,
              width: 52,
              height: 52,
              borderRadius: "50%",
              backgroundColor: PALETTE.surface,
              border: `5px solid ${PALETTE.forest}`,
            }}
          />
        </div>
      </div>

      {/* Teaser stage covered by StateSeatEscalator on "50" */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.forestSoft,
          borderRadius: 30,
          border: `3.5px solid ${PALETTE.forest}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.ink }}>
          Har Rajya Ki Seats Badhengi
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.forest }}>
          1.5x
        </div>
      </div>
    </div>
  );
};
