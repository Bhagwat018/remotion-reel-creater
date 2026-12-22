import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const TodayDec9CalendarFlip: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 405);
  if (!visible) return null;

  const flipRot = interpolate(spr, [0, 1], [-18, 0]);
  const dotScale = 1 + Math.sin(elapsed * 0.28) * 0.14;

  return (
    <div
      data-el="TodayDec9CalendarFlip"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "32px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 28px rgba(11, 138, 95, 0.22)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr}) perspective(800px) rotateX(${flipRot}deg)`,
        opacity: spr,
      }}
    >
      <SfxHit file="page-turn.wav" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 22,
            backgroundColor: PALETTE.surface,
            border: `3px solid ${PALETTE.borderDark}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilion, lineHeight: 1 }}>
            DEC
          </span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
            09
          </span>
        </div>

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFFFFF", transform: `scale(${dotScale})` }} />
            <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jadeSoft }}>
              AAJ KA LISTING
            </span>
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.12 }}>
            9 DECEMBER DEBUT
          </div>
        </div>
      </div>
    </div>
  );
};
