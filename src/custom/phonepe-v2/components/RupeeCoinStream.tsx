import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS, PALETTE, popSpring, floatY, countUp } from "../theme";

export const RupeeCoinStream: React.FC<{ sceneStartFrame: number }> = ({ sceneStartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = sceneStartFrame + frame;
  const trigger = 463;
  const s = popSpring(globalFrame, fps, trigger);
  if (s <= 0.01) return null;

  const yFloat = floatY(frame, 0.09, 7, 4.8999999999999995);
  const accentColor = PALETTE.emerald;
  const accentBg = PALETTE.emeraldLight || PALETTE.indigoLight;
  const rot = (1 - s) * -6;
  const pct = countUp(globalFrame, trigger, 18, 100);

  const isBanner = "middle-right" === "top" || "middle-right" === "bottom";
  const isHero = "middle-right" === "middle";

  return (
    <div
      style={{
        transform: `scale(${s}) translateY(${yFloat}px) rotate(${rot}deg)`,
        opacity: Math.min(1, s * 1.4),
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.ink}`,
        borderRadius: 28,
        padding: isHero ? "34px 40px" : "22px 30px",
        boxShadow: `0 14px 0 ${PALETTE.ink}, 0 20px 40px rgba(15,23,42,0.12)`,
        display: "flex",
        flexDirection: isBanner ? "row" : "column",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
        width: isHero ? "100%" : isBanner ? "100%" : "47%",
        minHeight: isHero ? 280 : 150,
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: isHero ? 120 : 88,
            height: isHero ? 120 : 88,
            borderRadius: 22,
            backgroundColor: accentBg,
            border: `3px solid ${accentColor}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width={isHero ? 64 : 48} height={isHero ? 64 : 48} viewBox="0 0 48 48" fill="none">
            <rect x="6" y="6" width="36" height="36" rx="10" stroke={accentColor} strokeWidth="4" />
            <path d="M16 24L22 30L33 18" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: isHero ? 64 : 48,
              fontWeight: 900,
              color: PALETTE.ink,
              lineHeight: 1.05,
            }}
          >
            PAISA OUT
          </div>
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: isHero ? 32 : 26,
              fontWeight: 700,
              color: accentColor,
              marginTop: 6,
            }}
          >
            CASH EXTRACTION
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: accentColor,
          color: "#FFFFFF",
          fontFamily: FONTS.heading,
          fontSize: isHero ? 44 : 32,
          fontWeight: 900,
          padding: "10px 22px",
          borderRadius: 16,
          whiteSpace: "nowrap",
        }}
      >
        ₹₹₹
      </div>
    </div>
  );
};
