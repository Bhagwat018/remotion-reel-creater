import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NasdaqTechTower");

export const NasdaqTechTower: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const y = interpolate(spr, [0, 1], [120, 0]);
  const barH = interpolate(elapsed, [0, 22], [40, 210], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="NasdaqTechTower"
      style={{
        position: "absolute",
        top: 500,
        left: SAFE.left,
        width: 472,
        height: 660,
        backgroundColor: PALETTE.surface,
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
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.cerulean }}>
          US TECH INDEX
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink }}>
          NASDAQ
        </div>
      </div>
      <svg width="100%" height="260" viewBox="0 0 380 260">
        <rect x="24" y={240 - barH * 0.6} width="76" height={barH * 0.6} rx="12" fill={PALETTE.ceruleanSoft} stroke={PALETTE.cerulean} strokeWidth="3" />
        <rect x="144" y={240 - barH * 0.85} width="76" height={barH * 0.85} rx="12" fill={PALETTE.cerulean} stroke={PALETTE.ink} strokeWidth="3" />
        <rect x="264" y={240 - barH} width="76" height={barH} rx="12" fill={PALETTE.jade} stroke={PALETTE.ink} strokeWidth="3" />
      </svg>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        Signals IT & growth sentiment
      </div>
    </div>
  );
};
