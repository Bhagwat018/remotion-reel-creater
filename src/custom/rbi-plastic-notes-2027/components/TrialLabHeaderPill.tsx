import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const TrialLabHeaderPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const dot = 0.4 + 0.6 * Math.abs(Math.sin(elapsed * 0.2));

  return (
    <div
      data-el="TrialLabHeaderPill"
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
      <SfxTrigger file="pop.mp3" volume={0.14} />

      {/* Top Banner (0..226) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 226,
          backgroundColor: PALETTE.sapphire,
          color: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.ochre}`,
          padding: "32px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: PALETTE.ochreSoft, opacity: dot }} />
            <span style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphireSoft }}>
              PHASE 1 FIELD TEST
            </span>
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, lineHeight: 1.1, marginTop: 8 }}>
            Pehla Trial Batch
          </div>
        </div>
        <div
          style={{
            backgroundColor: PALETTE.card,
            color: PALETTE.sapphire,
            borderRadius: 20,
            padding: "16px 26px",
            fontFamily: FONT_HEADING,
            fontSize: 34,
            fontWeight: 800,
          }}
        >
          PILOT
        </div>
      </div>

      {/* Left Context Lab Pillar (250..792) leaving Right (434..984) for 200Cr Counter */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          width: 410,
          height: 542,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: "36px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ochre }}>
          KYUN HO RAHA TEST?
        </div>
        <svg width="330" height="220" viewBox="0 0 330 220">
          <rect x="20" y="20" width="290" height="180" rx="24" fill={PALETTE.ochreSoft} stroke={PALETTE.ochre} strokeWidth="4" />
          <path d="M 110 50 L 220 50 L 200 100 L 245 168 L 85 168 L 130 100 Z" fill={PALETTE.card} stroke={PALETTE.darkBorder} strokeWidth="4" />
          <path d="M 105 136 L 225 136 L 238 164 L 92 164 Z" fill={PALETTE.jade} opacity="0.8" />
          <circle cx="150" cy="145" r="7" fill={PALETTE.card} />
          <circle cx="184" cy="152" r="5" fill={PALETTE.card} />
        </svg>
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink }}>
            Climate & ATM Fit
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.muted, marginTop: 6 }}>
            Garmi, nami aur machine jaanch
          </div>
        </div>
      </div>
    </div>
  );
};
