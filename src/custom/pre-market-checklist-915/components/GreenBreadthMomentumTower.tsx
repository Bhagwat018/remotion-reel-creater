import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("GreenBreadthMomentumTower");

export const GreenBreadthMomentumTower: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const hScale = interpolate(elapsed, [0, 22], [0.25, 1], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="GreenBreadthMomentumTower"
      style={{
        position: "absolute",
        top: 600,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
        Broad Market Participation
      </div>
      <svg width="100%" height="260" viewBox="0 0 880 260" style={{ marginTop: 18 }}>
        {[0.4, 0.55, 0.72, 0.85, 0.96].map((pct, i) => {
          const barH = 210 * pct * hScale;
          return (
            <rect
              key={i}
              x={36 + i * 170}
              y={240 - barH}
              width="120"
              height={barH}
              rx="16"
              fill={i >= 3 ? PALETTE.jade : PALETTE.jadeSoft}
              stroke={PALETTE.jade}
              strokeWidth="4"
            />
          );
        })}
      </svg>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        Advances &gt; Declines = Genuine Buying Breadth
      </div>
    </div>
  );
};
