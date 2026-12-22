import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

/**
 * Renders strictly in the post-caption tail window (f1339..f1365) so it never overlaps captions.
 */
export const FinalDisclaimerFooter: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 1339) return null;

  const op = interpolate(frame, [1339, 1346], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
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
          border: `3px solid ${PALETTE.borderInk}`,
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
        <div style={{ color: PALETTE.muted, marginTop: 4 }}>
          Source: Social Worth Technologies (Fibe) RHP / NSE / BSE (Dec 2026)
        </div>
      </div>
    </div>
  );
};
