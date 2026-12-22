import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitHeadingSize, SfxTrigger, useWordCue } from "../motion";

export const HookPlasticNoteCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordCue(shotStart, triggerFrame, true);
  if (!visible) return null;

  const shimmerX = interpolate((elapsed * 9) % 1100, [0, 1100], [-220, 980]);
  const noteBob = Math.sin(elapsed * 0.14) * 7;
  const headline = "INDIA MEIN PLASTIC NOTE?";
  const headSize = fitHeadingSize(headline, FONT_HEADING, 800, 880, 66, 46);

  return (
    <div
      data-el="HookPlasticNoteCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        pointerEvents: "none",
        transform: `scale(${settleScale})`,
        transformOrigin: "40% 30%",
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.16} />

      {/* Upper Full-Width Hero Card (0..540) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 540,
          backgroundColor: PALETTE.card,
          borderRadius: 34,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `10px 10px 0px ${PALETTE.sapphire}`,
          padding: 40,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: shimmerX,
            width: 140,
            height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(30,64,175,0.09), transparent)",
            transform: "skewX(-18deg)",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              backgroundColor: PALETTE.vermilion,
              color: PALETTE.card,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              padding: "10px 24px",
              borderRadius: 999,
            }}
          >
            RBI CURRENCY REALITY
          </span>
          <span
            style={{
              backgroundColor: PALETTE.sapphireSoft,
              color: PALETTE.sapphire,
              border: `2.5px solid ${PALETTE.sapphire}`,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            ₹10 & ₹20
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: headSize,
            fontWeight: 800,
            color: PALETTE.ink,
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
          }}
        >
          {headline}
        </div>

        {/* Twin Drawn Vector Banknotes Preview */}
        <div style={{ display: "flex", gap: 28, alignItems: "center", transform: `translateY(${noteBob}px)` }}>
          <svg width="420" height="170" viewBox="0 0 420 170">
            <rect x="6" y="6" width="408" height="158" rx="22" fill={PALETTE.ochreSoft} stroke={PALETTE.ochre} strokeWidth="4" />
            <rect x="26" y="24" width="110" height="122" rx="14" fill="rgba(255,255,255,0.7)" stroke={PALETTE.ochre} strokeWidth="3" strokeDasharray="7 5" />
            <text x="81" y="95" textAnchor="middle" fill={PALETTE.ochre} fontFamily={FONT_BODY} fontSize="22" fontWeight="700">CLEAR</text>
            <text x="275" y="92" textAnchor="middle" fill={PALETTE.ochre} fontFamily={FONT_HEADING} fontSize="64" fontWeight="800">₹10</text>
            <text x="275" y="132" textAnchor="middle" fill={PALETTE.ink} fontFamily={FONT_BODY} fontSize="22" fontWeight="600">POLYMER TRIAL</text>
          </svg>
          <svg width="420" height="170" viewBox="0 0 420 170">
            <rect x="6" y="6" width="408" height="158" rx="22" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="4" />
            <rect x="26" y="24" width="110" height="122" rx="14" fill="rgba(255,255,255,0.7)" stroke={PALETTE.jade} strokeWidth="3" strokeDasharray="7 5" />
            <text x="81" y="95" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_BODY} fontSize="22" fontWeight="700">CLEAR</text>
            <text x="275" y="92" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontSize="64" fontWeight="800">₹20</text>
            <text x="275" y="132" textAnchor="middle" fill={PALETTE.ink} fontFamily={FONT_BODY} fontSize="22" fontWeight="600">POLYMER TRIAL</text>
          </svg>
        </div>
      </div>

      {/* Lower-Left Anchor Panel (568..792) leaving Right (568..792) for PolymerWindowSpecLayer */}
      <div
        style={{
          position: "absolute",
          top: 568,
          left: 0,
          width: 556,
          height: 224,
          backgroundColor: PALETTE.sapphire,
          color: PALETTE.card,
          borderRadius: 28,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: "28px 36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.sapphireSoft }}>
          VIRAL KHABAR VS SACH
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, lineHeight: 1.15 }}>
          Par Abhi Kahan Hain?
        </div>
      </div>
    </div>
  );
};
