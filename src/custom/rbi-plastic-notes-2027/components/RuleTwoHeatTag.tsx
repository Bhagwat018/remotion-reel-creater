import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const RuleTwoHeatTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="RuleTwoHeatTag"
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
      <SfxTrigger file="switch.wav" volume={0.14} />

      {/* Top Heat Alert Header (0..210) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 210,
          backgroundColor: PALETTE.vermilion,
          color: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.ochre}`,
          padding: "30px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilionSoft }}>
            NIYAM #2 • PHYSICAL CARE
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800 }}>
            Garm Press Se Bachayein!
          </div>
        </div>
        <div style={{ backgroundColor: PALETTE.card, color: PALETTE.vermilion, padding: "14px 26px", borderRadius: 18, fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, transform: `scale(${pulse})` }}>
          HEAT!
        </div>
      </div>

      {/* Right Context Column (234..792) leaving Left (0..516) for HotIronHazardSvg */}
      <div
        style={{
          position: "absolute",
          top: 234,
          left: 540,
          width: 444,
          height: 558,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: 36,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilion }}>
          KYA KHATRA HAI?
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
          Kapdon Ki Pocket Mein Note Reh Gaya?
        </div>
        <div
          style={{
            backgroundColor: PALETTE.ochreSoft,
            border: `3px solid ${PALETTE.ochre}`,
            borderRadius: 22,
            padding: "22px 24px",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.ink,
            lineHeight: 1.35,
          }}
        >
          Press ya garam chulhe ke paas rakhne par plastic note kharab ho sakta hai.
        </div>
      </div>
    </div>
  );
};
