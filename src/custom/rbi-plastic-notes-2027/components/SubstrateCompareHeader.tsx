import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const SubstrateCompareHeader: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const wobble = Math.sin(elapsed * 0.14) * 3;

  return (
    <div
      data-el="SubstrateCompareHeader"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        pointerEvents: "none",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="whoosh.mp3" volume={0.14} />

      {/* Top Comparison Header (0..226) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 226,
          backgroundColor: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.jade}`,
          padding: "30px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jade }}>
            LIFESPAN & STRENGTH BATTLE
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.ink }}>
            Kagaz vs Polymer Note
          </div>
        </div>
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            backgroundColor: PALETTE.ochre,
            color: PALETTE.card,
            fontFamily: FONT_HEADING,
            fontSize: 38,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(${wobble}deg)`,
          }}
        >
          VS
        </div>
      </div>

      {/* Left Baseline Tower: Cotton Paper 1X (250..792) leaving Right for 3X Polymer Tower */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          width: 470,
          height: 542,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 30,
          border: `4px solid ${PALETTE.stoneBorder}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
            PURANA KAGAZ (COTTON)
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 800, color: PALETTE.muted, marginTop: 8 }}>
            1X
          </div>
        </div>
        <div style={{ height: 220, display: "flex", alignItems: "flex-end" }}>
          <div style={{ width: "100%", height: "34%", backgroundColor: PALETTE.stoneBorder, borderRadius: 20, border: `3px solid ${PALETTE.darkBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
            Base Life
          </div>
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Jaldi muda, maila aur phata
        </div>
      </div>
    </div>
  );
};
