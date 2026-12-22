import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const DisclaimerSourceFooter: React.FC = () => {
  const frame = useCurrentFrame();
  // Appears ONLY after final spoken caption word ends (f=1272..1308) -> zero collision with captions!
  if (frame < 1272) return null;

  const op = interpolate(frame, [1272, 1280], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
        <div>Sirf educational. Koi investment ya political salah nahi.</div>
        <div style={{ color: PALETTE.muted, marginTop: 4 }}>
          Source: Sansad.in, PRS India, PIB (Dec 2026)
        </div>
      </div>
    </div>
  );
};
