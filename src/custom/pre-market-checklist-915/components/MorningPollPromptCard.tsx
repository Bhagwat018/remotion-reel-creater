import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("MorningPollPromptCard");

export const MorningPollPromptCard: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="MorningPollPromptCard"
      style={{
        position: "absolute",
        top: 362,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.cerulean,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 26,
        padding: "30px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.surface }}>
        Aap Pehle Kya Dekhte Hain?
      </div>
    </div>
  );
};
