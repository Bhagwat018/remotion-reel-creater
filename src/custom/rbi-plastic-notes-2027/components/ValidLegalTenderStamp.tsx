import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const ValidLegalTenderStamp: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const tilt = -4 + Math.sin(elapsed * 0.15) * 1.5;

  return (
    <div
      data-el="ValidLegalTenderStamp"
      style={{
        position: "absolute",
        top: 204,
        left: 728,
        width: 256,
        height: 300,
        backgroundColor: PALETTE.jadeSoft,
        borderRadius: 28,
        border: `5px solid ${PALETTE.jade}`,
        boxShadow: `6px 6px 0px ${PALETTE.darkBorder}`,
        padding: "26px 22px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 10,
        transform: `scale(${spr}) rotate(${tilt}deg)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.16} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.jade, lineHeight: 1 }}>
        100%
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
        VALID
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.jade }}>
        NO BAN
      </div>
    </div>
  );
};
