import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CANVAS_SAFE, FED_PALETTE, FONT_BODY } from "../theme";

export const DisclaimerTailFooter: React.FC = () => {
  const frame = useCurrentFrame();
  // Own clean window f1215..1239 after final spoken word ends at f1212
  if (frame < 1215) return null;

  const op = interpolate(frame, [1215, 1221], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      data-el="DisclaimerTailFooter"
      data-role="disclaimer"
      style={{
        position: "absolute",
        top: CANVAS_SAFE.captionTop,
        left: CANVAS_SAFE.sidePad,
        right: CANVAS_SAFE.sidePad,
        height: CANVAS_SAFE.captionBottom - CANVAS_SAFE.captionTop,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: op,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: FED_PALETTE.cardWhite,
          border: `3.5px solid ${FED_PALETTE.lineBold}`,
          borderRadius: 24,
          padding: "20px 36px",
          width: "100%",
          textAlign: "center",
          fontFamily: FONT_BODY,
          fontSize: 25,
          fontWeight: 600,
          color: FED_PALETTE.inkDeep,
          lineHeight: 1.35,
        }}
      >
        <div>Sirf educational. SEBI-registered adviser nahi. Koi salah nahi.</div>
        <div style={{ color: FED_PALETTE.inkSlate, marginTop: 4 }}>
          Source: Federal Reserve, Reuters, Bloomberg (9 Dec 2026)
        </div>
      </div>
    </div>
  );
};
