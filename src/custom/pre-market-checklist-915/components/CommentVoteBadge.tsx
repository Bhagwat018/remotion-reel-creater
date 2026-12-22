import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("CommentVoteBadge");

export const CommentVoteBadge: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="CommentVoteBadge"
      style={{
        position: "absolute",
        top: 1120,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.amberSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "28px 40px",
        transform: `scale(${spr})`,
        textAlign: "center",
        fontFamily: FONT_BODY,
        fontSize: 32,
        fontWeight: 700,
        color: PALETTE.ink,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      Comment A / B / C / D below!
    </div>
  );
};
