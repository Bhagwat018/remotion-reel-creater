import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const TomorrowDec10Countdown: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 838);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.25) * 0.03;

  return (
    <div
      data-el="TomorrowDec10Countdown"
      style={{
        position: "absolute",
        top: 734,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 44px",
        borderRadius: 30,
        backgroundColor: PALETTE.saffronSoft,
        border: `3px solid ${PALETTE.saffron}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.saffron }}>
          LISTING TOMORROW
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.08 }}>
          10 DECEMBER 2026
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
          Kal bazaar mein khulega
        </div>
      </div>

      <div
        style={{
          width: 112,
          height: 112,
          borderRadius: 24,
          backgroundColor: PALETTE.saffron,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>DEC</span>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>10</span>
      </div>
    </div>
  );
};
