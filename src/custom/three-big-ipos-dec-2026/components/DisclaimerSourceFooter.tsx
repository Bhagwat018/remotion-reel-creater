import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const DisclaimerSourceFooter: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 1306) return null;

  const op = interpolate(frame, [1306, 1314], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      data-el="DisclaimerSourceFooter"
      data-role="disclaimer"
      style={{
        position: "absolute",
        top: SAFE.captionTop,
        left: SAFE.left,
        right: SAFE.right,
        height: SAFE.captionBottom - SAFE.captionTop,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: op,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `3px solid ${PALETTE.borderDark}`,
          borderRadius: 22,
          padding: "18px 34px",
          width: "100%",
          textAlign: "center",
          fontFamily: FONT_BODY,
          fontSize: 25,
          fontWeight: 600,
          color: PALETTE.ink,
          lineHeight: 1.35,
        }}
      >
        <div>Sirf educational jankari. SEBI-registered adviser nahi. Koi salah nahi.</div>
        <div style={{ color: PALETTE.muted, marginTop: 4 }}>
          Source: RHP / SEBI / Chittorgarh / Groww / The Hindu (9 Dec 2026)
        </div>
      </div>
    </div>
  );
};
