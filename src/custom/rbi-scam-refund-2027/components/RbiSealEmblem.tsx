import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const RbiSealEmblem: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 183,
  triggerFrame = 211,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const spin = interpolate(spr, [0, 1], [-18, 0]);
  const shine = interpolate(elapsed % 45, [0, 45], [-160, 480]);

  return (
    <div
      data-el="RbiSealEmblem"
      style={{
        position: "absolute",
        top: 386,
        right: 0,
        width: 478,
        height: 460,
        backgroundColor: PALETTE.bgPeriwinkle,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 30,
        padding: 40,
        boxShadow: `10px 10px 0px ${PALETTE.jade}`,
        transform: `scale(${spr}) rotate(${spin}deg)`,
        opacity: spr,
        boxSizing: "border-box",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: shine,
          width: 90,
          height: "100%",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
          transform: "skewX(-20deg)",
        }}
      />
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          color: PALETTE.jade,
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        CENTRAL BANK RULE
      </div>

      {/* Custom Vector RBI Dome + Shield */}
      <svg width={170} height={170} viewBox="0 0 170 170">
        <circle cx="85" cy="85" r="78" fill="#FFFFFF" stroke={PALETTE.borderDark} strokeWidth={5} />
        <path d="M40 72 L85 38 L130 72 Z" fill={PALETTE.cerulean} stroke={PALETTE.borderDark} strokeWidth={3} />
        <rect x="44" y="76" width="14" height="44" fill={PALETTE.ink} />
        <rect x="78" y="76" width="14" height="44" fill={PALETTE.ink} />
        <rect x="112" y="76" width="14" height="44" fill={PALETTE.ink} />
        <rect x="34" y="122" width="102" height="12" rx={4} fill={PALETTE.jade} />
      </svg>

      <div
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 44,
          fontWeight: 800,
          color: PALETTE.ink,
        }}
      >
        RBI FINAL
      </div>
    </div>
  );
};
