import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const Hook218ZeroHero: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, 0, true);
  if (!visible) return null;

  const subCount = useCountUp(elapsed, 40, 218, 20, 0);
  const pulse = 1 + Math.sin(elapsed * 0.25) * 0.025;

  return (
    <div
      data-el="Hook218ZeroHero"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 14px 36px rgba(18, 23, 42, 0.10)",
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: PALETTE.vermilionSoft,
            border: `2px solid ${PALETTE.vermilion}`,
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.vermilion,
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: PALETTE.vermilion, transform: `scale(${pulse})` }} />
          DEC IPO REALITY CHECK
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 32,
            fontWeight: 800,
            color: PALETTE.indigo,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {subCount}x
        </div>
      </div>

      <div
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.12,
          color: PALETTE.ink,
          letterSpacing: "-0.01em",
        }}
      >
        218x BHARKE BHI{" "}
        <span style={{ color: PALETTE.vermilion }}>0% KAMAI?</span>
      </div>

      <div
        style={{
          marginTop: 14,
          height: 8,
          width: `${interpolate(elapsed, [0, 22], [35, 100], { extrapolateRight: "clamp" })}%`,
          borderRadius: 999,
          background: `linear-gradient(90deg, ${PALETTE.indigo}, ${PALETTE.vermilion})`,
        }}
      />
    </div>
  );
};
