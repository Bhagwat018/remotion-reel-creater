import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const MidpointRuleInvertBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const flash = Math.sin(elapsed * 0.3) > 0 ? PALETTE.vermilion : PALETTE.ochre;

  return (
    <div
      data-el="MidpointRuleInvertBanner"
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
      <SfxTrigger file="switch.wav" volume={0.16} />

      {/* High-Contrast Dark Signal Interrupt Header (0..240) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 240,
          backgroundColor: PALETTE.darkBorder,
          color: PALETTE.card,
          borderRadius: 32,
          border: `5px solid ${flash}`,
          boxShadow: `10px 10px 0px ${PALETTE.vermilion}`,
          padding: "32px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ochreSoft }}>
            IMPORTANT CHECKLIST • TWIST
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, lineHeight: 1.1, marginTop: 8 }}>
            3 Baatein Dhyan Rakhein!
          </div>
        </div>
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: 24,
            backgroundColor: flash,
            color: PALETTE.card,
            fontFamily: FONT_HEADING,
            fontSize: 64,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          3
        </div>
      </div>

      {/* Left Radar Counter Column (264..792) leaving Right (384..984) for ThreeAlertLadder */}
      <div
        style={{
          position: "absolute",
          top: 264,
          left: 0,
          width: 360,
          height: 528,
          backgroundColor: PALETTE.vermilionSoft,
          borderRadius: 30,
          border: `4px solid ${PALETTE.vermilion}`,
          padding: 36,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilion }}>
          CONSUMER ALERT
        </div>
        <svg width="200" height="200" viewBox="0 0 200 200">
          <polygon points="100,18 188,172 12,172" fill={PALETTE.card} stroke={PALETTE.vermilion} strokeWidth="8" strokeLinejoin="round" />
          <rect x="92" y="68" width="16" height="54" rx="8" fill={PALETTE.vermilion} />
          <circle cx="100" cy="144" r="10" fill={PALETTE.vermilion} />
        </svg>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
          Har Citizen Ke Liye Zaroori
        </div>
      </div>
    </div>
  );
};
