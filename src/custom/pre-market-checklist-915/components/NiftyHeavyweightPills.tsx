import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NiftyHeavyweightPills");

export const NiftyHeavyweightPills: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const floatY = Math.sin(elapsed * 0.16) * 5;
  return (
    <div
      data-el="NiftyHeavyweightPills"
      style={{
        position: "absolute",
        top: 635,
        left: SAFE.left,
        right: SAFE.right,
        display: "flex",
        gap: 18,
        transform: `scale(${spr}) translateY(${floatY}px)`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      {["Index Weight Trap", "Narrow Move", "Check Breadth"].map((label) => (
        <div
          key={label}
          style={{
            flex: 1,
            backgroundColor: PALETTE.surface,
            border: `2.5px solid ${PALETTE.borderStrong}`,
            borderRadius: 18,
            padding: "18px 14px",
            textAlign: "center",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.ink,
          }}
        >
          {label}
        </div>
      ))}
    </div>
  );
};
