import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitFontSize, SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const HookSeats816Hero: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame, true);
  if (!visible) return null;

  const countVal = useCountUpValue(elapsed + 3, 543, 816, 24);
  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.025;
  const barPct = interpolate(elapsed, [0, 24], [64, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headline = "816 Seats Wala Bill Pass?";
  const headSize = fitFontSize(headline, FONT_HEADING, 700, 860, 64, 46);

  return (
    <div
      data-el="HookSeats816Hero"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 20,
        transform: `scale(${settleScale})`,
        transformOrigin: "30% 20%",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Asymmetric Top-Left Bleeding Pill */}
        <div
          style={{
            alignSelf: "flex-start",
            marginLeft: -48,
            padding: "12px 36px 12px 48px",
            backgroundColor: PALETTE.terracotta,
            color: PALETTE.surface,
            borderRadius: "0 999px 999px 0",
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.02em",
            boxShadow: "0 10px 26px rgba(217,72,43,0.22)",
          }}
        >
          PARLIAMENT SHOCK • DEC 2026
        </div>

        {/* Main Hook Card (0..495) */}
        <div
          style={{
            backgroundColor: PALETTE.surface,
            borderRadius: 34,
            border: `4px solid ${PALETTE.borderDark}`,
            boxShadow: `10px 10px 0px ${PALETTE.forest}`,
            padding: 40,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
                NAYA SEAT MODEL
              </div>
              <div
                style={{
                  fontFamily: FONT_HEADING,
                  fontSize: 92,
                  fontWeight: 700,
                  lineHeight: 0.98,
                  color: PALETTE.forest,
                  fontVariantNumeric: "tabular-nums",
                  transform: `scale(${pulse})`,
                  transformOrigin: "left center",
                }}
              >
                {countVal} SEATS
              </div>
            </div>

            <svg width="96" height="96" viewBox="0 0 96 96" style={{ flexShrink: 0 }}>
              <rect x="6" y="6" width="84" height="84" rx="22" fill={PALETTE.forestSoft} stroke={PALETTE.forest} strokeWidth="4" />
              <path d="M 22 68 A 26 26 0 0 1 74 68" fill="none" stroke={PALETTE.forest} strokeWidth="6" strokeLinecap="round" />
              <path d="M 32 68 A 16 16 0 0 1 64 68" fill="none" stroke={PALETTE.terracotta} strokeWidth="5" strokeLinecap="round" />
              <circle cx="48" cy="68" r="5" fill={PALETTE.ink} />
            </svg>
          </div>

          <div
            style={{
              fontFamily: FONT_HEADING,
              fontSize: headSize,
              fontWeight: 700,
              color: PALETTE.ink,
              lineHeight: 1.12,
              letterSpacing: "-0.01em",
            }}
          >
            {headline}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
              <span>Abhi: 543 Seats</span>
              <span style={{ color: PALETTE.forest, fontWeight: 700 }}>Target: 816 (+50%)</span>
            </div>
            <div style={{ height: 18, borderRadius: 999, backgroundColor: PALETTE.bgAlt, overflow: "hidden", border: `2px solid ${PALETTE.border}` }}>
              <div
                style={{
                  width: `${barPct}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${PALETTE.marigold}, ${PALETTE.forest})`,
                  borderRadius: 999,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Lower Teaser Band (510..820, cleanly covered by HemicycleSeatArc on "seats") */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.marigoldSoft,
          border: `3.5px solid ${PALETTE.marigold}`,
          borderRadius: 28,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.ink }}>
          Par Itne Votes Aaye Kaise?
        </div>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.surface,
            backgroundColor: PALETTE.terracotta,
            padding: "10px 22px",
            borderRadius: 999,
          }}
        >
          DELIMITATION BILL
        </span>
      </div>
    </div>
  );
};
