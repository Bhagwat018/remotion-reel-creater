import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const AhaShareSunburstCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const rot = elapsed * 1.6;

  return (
    <div
      data-el="AhaShareSunburstCard"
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
      <SfxTrigger file="ding.mp3" volume={0.18} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 270,
          backgroundColor: PALETTE.ochreSoft,
          borderRadius: 34,
          border: `4px solid ${PALETTE.ochre}`,
          boxShadow: `10px 10px 0px ${PALETTE.sapphire}`,
          padding: "32px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ochre }}>
            SHARE THE TRUTH • AHA!
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1, marginTop: 8 }}>
            Us Dost Ko Bhejiye!
          </div>
        </div>
        <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: `rotate(${rot}deg)`, flexShrink: 0 }}>
          <circle cx="55" cy="55" r="46" fill={PALETTE.ochre} stroke={PALETTE.darkBorder} strokeWidth="4" strokeDasharray="14 8" />
          <text x="55" y="66" textAnchor="middle" fill={PALETTE.card} fontFamily={FONT_HEADING} fontSize="34" fontWeight="800">★</text>
        </svg>
      </div>

      {/* Right Context Column (294..792) leaving Left (0..516) for FriendForwardChatMock */}
      <div
        style={{
          position: "absolute",
          top: 294,
          left: 540,
          width: 444,
          height: 498,
          backgroundColor: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: 36,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphire }}>
          KYUN SHARE KAREIN?
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
          Har Forward Sach Nahi Hota
        </div>
        <div style={{ backgroundColor: PALETTE.sapphireSoft, borderRadius: 20, padding: "20px 24px", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.sapphire }}>
          1 Share = Family & Friends Fraud Se Safe
        </div>
      </div>
    </div>
  );
};
