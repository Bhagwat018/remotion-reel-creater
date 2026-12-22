import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, PALETTE } from "../theme";

export const EndDisclaimerFooter: React.FC = () => {
  const frame = useCurrentFrame();
  // Appears cleanly ONLY after spoken words finish (f >= 1262) -> zero overlap with captions
  if (frame < 1262) return null;

  const op = interpolate(frame, [1262, 1270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      data-el="EndDisclaimerFooter"
      data-role="disclaimer"
      style={{
        position: "absolute",
        top: 1414,
        left: 48,
        right: 48,
        height: 184,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: op,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          border: `3px solid ${PALETTE.borderDark}`,
          borderRadius: 22,
          padding: "20px 36px",
          width: "100%",
          textAlign: "center",
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 600,
          color: PALETTE.ink,
          lineHeight: 1.35,
        }}
      >
        <div>Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.</div>
        <div style={{ color: PALETTE.inkMuted, marginTop: 4 }}>
          Source: RBI Directions (24 Jun 2026), MHA / I4C (PIB)
        </div>
      </div>
    </div>
  );
};
