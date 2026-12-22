import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const RuleVerdictPrompt: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1179,
  triggerFrame = 1179,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="RuleVerdictPrompt"
      style={{
        position: "absolute",
        top: 374,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.ink,
        color: "#FFFFFF",
        borderRadius: 26,
        padding: "30px 40px",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerineSoft, letterSpacing: TYPE_SCALE.tracking }}>
        AAPKI RAYE KYA HAI?
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 50, fontWeight: 800, color: "#FFFFFF", marginTop: 8 }}>
        Kya ₹25,000 Limit Sahi Hai?
      </div>
    </div>
  );
};
