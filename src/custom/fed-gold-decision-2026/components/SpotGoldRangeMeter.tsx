import React from "react";
import { interpolate } from "remotion";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const SpotGoldRangeMeter: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const markerPct = interpolate(elapsed, [0, 22], [12, 62], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bobX = Math.sin(elapsed * 0.18) * 10;

  return (
    <div
      data-el="SpotGoldRangeMeter"
      style={{
        position: "absolute",
        top: 316,
        left: 0,
        width: 984,
        height: 390,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullionBright}`,
        padding: 42,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.bullion }}>
            SPOT GOLD • 9 DEC 2026
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 66, fontWeight: 800, color: FED_PALETTE.inkDeep, fontVariantNumeric: "tabular-nums" }}>
            $3,755 – $3,777
          </div>
        </div>
        <div
          style={{
            backgroundColor: FED_PALETTE.bullionSoft,
            border: `3px solid ${FED_PALETTE.bullion}`,
            borderRadius: 20,
            padding: "14px 24px",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: FED_PALETTE.inkDeep,
          }}
        >
          PER TROY OZ
        </div>
      </div>

      {/* Horizontal Range Track */}
      <div style={{ position: "relative", height: 74, display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: "100%",
            height: 26,
            borderRadius: 999,
            backgroundColor: FED_PALETTE.bgMist,
            border: `3px solid ${FED_PALETTE.lineBold}`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${markerPct}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${FED_PALETTE.cobalt}, ${FED_PALETTE.bullionBright})`,
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: `calc(${markerPct}% - 22px + ${bobX}px)`,
            width: 44,
            height: 44,
            borderRadius: "50%",
            backgroundColor: FED_PALETTE.bullionBright,
            border: `4px solid ${FED_PALETTE.lineBold}`,
          }}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        <span>Low: $3,736</span>
        <span>Current Band</span>
        <span style={{ color: FED_PALETTE.ruby, fontWeight: 700 }}>Cap: $3,800</span>
      </div>
    </div>
  );
};
