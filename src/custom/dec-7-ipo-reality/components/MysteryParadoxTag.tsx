import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const MysteryParadoxTag: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 49);
  if (!visible) return null;

  const ringScale = 1 + Math.sin(elapsed * 0.25) * 0.08;

  return (
    <div
      data-el="MysteryParadoxTag"
      style={{
        position: "absolute",
        top: 1126,
        left: SAFE.left + 44,
        right: SAFE.right + 44,
        padding: "26px 40px",
        borderRadius: 26,
        backgroundColor: PALETTE.indigo,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 28px rgba(43, 52, 184, 0.24)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr}) rotate(${(1 - spr) * -3}deg)`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            backgroundColor: PALETTE.saffronSoft,
            border: `3px solid ${PALETTE.saffron}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_HEADING,
            fontSize: 34,
            fontWeight: 800,
            color: PALETTE.ink,
            transform: `scale(${ringScale})`,
          }}
        >
          ?
        </div>
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: "#FFFFFF" }}>
            KYUN KHULA ZERO PE?
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 500, color: "#E6E9FB" }}>
            7 December IPOs ka poora sach aage
          </div>
        </div>
      </div>

      <svg width="42" height="42" viewBox="0 0 42 42">
        <path d="M 10 21 L 32 21 M 23 12 L 32 21 L 23 30" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
