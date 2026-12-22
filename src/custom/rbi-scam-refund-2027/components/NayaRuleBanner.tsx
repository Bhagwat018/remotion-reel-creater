import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const NayaRuleBanner: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 183,
  triggerFrame = 211,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ty = interpolate(spr, [0, 1], [120, 0]);

  return (
    <div
      data-el="NayaRuleBanner"
      style={{
        position: "absolute",
        top: 896,
        left: 0,
        right: 0,
        height: 430,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 32,
        padding: 40,
        boxShadow: `10px 10px 0px ${PALETTE.tangerine}`,
        transform: `translateY(${ty}px) scale(${spr})`,
        opacity: spr,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            backgroundColor: PALETTE.tangerineSoft,
            color: PALETTE.tangerine,
            border: `2.5px solid ${PALETTE.tangerine}`,
            borderRadius: 999,
            padding: "8px 22px",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          ISSUED 24 JUNE 2026
        </span>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.jade,
          }}
        >
          3 SCENARIOS COVERED
        </span>
      </div>

      <div
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 60,
          fontWeight: 800,
          color: PALETTE.ink,
          lineHeight: 1.12,
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        Naya Digital Scam Protection Rule
      </div>

      <div style={{ display: "flex", gap: 18 }}>
        {["1. Aapki Galti", "2. Bank Galti", "3. App / Network"].map((item) => (
          <div
            key={item}
            style={{
              flex: 1,
              backgroundColor: PALETTE.bgPeriwinkle,
              border: `2.5px solid ${PALETTE.borderDark}`,
              borderRadius: 16,
              padding: "14px 16px",
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.ink,
              textAlign: "center",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};
