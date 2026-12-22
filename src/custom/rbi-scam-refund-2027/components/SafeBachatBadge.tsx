import React from "react";
import { FONT_BODY, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const SafeBachatBadge: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 939,
  triggerFrame = 976,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="SafeBachatBadge"
      style={{
        position: "absolute",
        top: 1222,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.ink,
        color: "#FFFFFF",
        borderRadius: 20,
        padding: "20px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jadeSoft, letterSpacing: TYPE_SCALE.tracking }}>
        CHHOTE SCAM MEIN SURAKSHA
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerineSoft }}>
        1 JAN 2027 SE
      </span>
    </div>
  );
};
