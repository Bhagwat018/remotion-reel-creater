import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { PALETTE, SAFE } from "../theme";

export const VotePulseArrow: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1190);
  if (!visible) return null;

  const dy = Math.sin(elapsed * 0.35) * 8;

  return (
    <div
      data-el="VotePulseArrow"
      style={{
        position: "absolute",
        top: 1120,
        left: SAFE.left,
        right: SAFE.right,
        display: "flex",
        justifyContent: "center",
        gap: 36,
        transform: `scale(${spr}) translateY(${dy}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />
      {[0, 1, 2].map((i) => (
        <svg key={i} width="52" height="52" viewBox="0 0 52 52">
          <circle cx="26" cy="26" r="23" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="3" />
          <path d="M 16 22 L 26 33 L 36 22" fill="none" stroke={PALETTE.jade} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  );
};
