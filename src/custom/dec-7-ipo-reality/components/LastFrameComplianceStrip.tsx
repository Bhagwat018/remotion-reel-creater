import React from "react";
import { interpolate } from "remotion";
import { useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const LastFrameComplianceStrip: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed } = useWordTrigger(shotStart, 1282);
  if (!visible) return null;

  const op = interpolate(elapsed, [0, 5], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="LastFrameComplianceStrip"
      data-role="disclaimer"
      style={{
        position: "absolute",
        top: 1188,
        left: SAFE.left,
        right: SAFE.right,
        padding: "18px 28px",
        borderRadius: 18,
        backgroundColor: "rgba(255, 255, 255, 0.96)",
        border: `2px solid ${PALETTE.border}`,
        textAlign: "center",
        opacity: op,
      }}
    >
      <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.ink, lineHeight: 1.3 }}>
        Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 500, color: PALETTE.inkMuted, marginTop: 4 }}>
        Source: RHP / NSE / BSE, Dec 2026
      </div>
    </div>
  );
};
