import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const Padlock2051FreezeCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed } = useWordTrigger(shotStart, triggerFrame);
  const { fps } = useVideoConfig();
  if (!visible) return null;

  const slam = spring({ frame: elapsed, fps, config: { damping: 9, stiffness: 200 } });
  const scale = interpolate(slam, [0, 1], [1.35, 1]);
  const yr = useCountUpValue(elapsed, 1971, 2051, 24);
  const ringR = interpolate(elapsed, [0, 24], [55, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ringOp = interpolate(elapsed, [0, 24], [0.75, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="Padlock2051FreezeCard"
      style={{
        position: "absolute",
        top: 30,
        left: 36,
        width: 912,
        height: 550,
        backgroundColor: PALETTE.surface,
        borderRadius: 34,
        border: `5px solid ${PALETTE.borderDark}`,
        boxShadow: `12px 12px 0px ${PALETTE.forest}`,
        padding: 40,
        transform: `scale(${scale})`,
        opacity: Math.min(1, slam * 1.4),
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.18} />

      <svg width="260" height="290" viewBox="0 0 260 290" style={{ flexShrink: 0 }}>
        <circle cx="130" cy="170" r={ringR} fill="none" stroke={PALETTE.marigold} strokeWidth="6" opacity={ringOp} />
        <path
          d="M 74 125 V 85 A 56 56 0 0 1 186 85 V 125"
          fill="none"
          stroke={PALETTE.forest}
          strokeWidth="20"
          strokeLinecap="round"
        />
        <rect x="44" y="122" width="172" height="140" rx="26" fill={PALETTE.forest} stroke={PALETTE.borderDark} strokeWidth="6" />
        <circle cx="130" cy="182" r="22" fill={PALETTE.marigoldSoft} />
        <rect x="122" y="192" width="16" height="32" rx="8" fill={PALETTE.marigoldSoft} />
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <span
          style={{
            alignSelf: "flex-start",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.surface,
            backgroundColor: PALETTE.terracotta,
            padding: "8px 20px",
            borderRadius: 999,
          }}
        >
          AHA REVEAL • FREEZE LOCK
        </span>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 94,
            fontWeight: 700,
            color: PALETTE.forest,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 0.95,
          }}
        >
          {yr}
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.ink }}>
          Tak Hissa Locked!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Rajyon ka anupat 2051 tak bilkul wahi rahega
        </div>
      </div>
    </div>
  );
};
