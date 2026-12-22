import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("DowJonesBluechipTower");

export const DowJonesBluechipTower: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const y = interpolate(spr, [0, 1], [120, 0]);
  const barH = interpolate(elapsed, [0, 22], [40, 200], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="DowJonesBluechipTower"
      style={{
        position: "absolute",
        top: 500,
        right: SAFE.right,
        width: 472,
        height: 660,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 36px",
        transform: `translateY(${y}px) scale(${spr})`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerine }}>
          US BLUECHIP 30
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink }}>
          DOW JONES
        </div>
      </div>
      <svg width="100%" height="260" viewBox="0 0 380 260">
        <rect x="24" y={240 - barH * 0.7} width="76" height={barH * 0.7} rx="12" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="3" />
        <rect x="144" y={240 - barH * 0.9} width="76" height={barH * 0.9} rx="12" fill={PALETTE.tangerine} stroke={PALETTE.ink} strokeWidth="3" />
        <rect x="264" y={240 - barH * 0.78} width="76" height={barH * 0.78} rx="12" fill={PALETTE.ink} stroke={PALETTE.ink} strokeWidth="3" />
      </svg>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        Tracks banks & industrial mood
      </div>
    </div>
  );
};
