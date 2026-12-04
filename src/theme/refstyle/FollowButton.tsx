import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface FollowButtonProps {
  handle?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
  switchAt?: number;
}

export const FollowButton: React.FC<FollowButtonProps> = ({
  handle = "@techwith.genz",
  x = 0.5,
  y = 0.58,
  startSec,
  endSec,
  switchAt,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const clickAt = switchAt ?? startSec + 1.4;
  const isFollowing = t >= clickAt;

  // Brief click squeeze bounce right when clicked
  const dtClick = t - clickAt;
  const clickPulse =
    dtClick >= 0 && dtClick < 0.25 ? 1 - 0.08 * Math.sin((dtClick / 0.25) * Math.PI) : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * clickPulse * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        backgroundColor: isFollowing ? REF_COLORS.green : REF_COLORS.navy,
        color: REF_COLORS.offwhite,
        borderRadius: 999,
        padding: "24px 56px",
        display: "inline-flex",
        alignItems: "center",
        gap: 18,
        fontFamily: REF_FONT,
        fontWeight: 700,
        fontSize: 44,
        boxShadow: "0 20px 32px rgba(28, 40, 38, 0.28)",
        zIndex: 28,
        whiteSpace: "nowrap",
      }}
    >
      <svg width={40} height={40} viewBox="0 0 40 40">
        {isFollowing ? (
          <path
            d="M8 21 L16 29 L32 12"
            fill="none"
            stroke={REF_COLORS.offwhite}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M20 8 V32 M8 20 H32"
            stroke={REF_COLORS.offwhite}
            strokeWidth="5"
            strokeLinecap="round"
          />
        )}
      </svg>
      <span>{isFollowing ? `Following ${handle}` : `Follow ${handle}`}</span>
    </div>
  );
};
