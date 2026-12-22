import React from "react";
import { interpolate } from "remotion";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const CtaCursorTap: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const cursorY = interpolate(elapsed, [0, 18], [46, -16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tapDip = elapsed > 18 && elapsed < 26 ? 0.86 : 1;

  return (
    <div
      data-el="CtaCursorTap"
      style={{
        position: "absolute",
        top: 486,
        left: 0,
        width: 984,
        height: 220,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 30,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "32px 42px",
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="mouse-click.wav" volume={0.15} />

      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
          SAVE & FOLLOW
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          12:30 AM & 1:00 AM UPDATES
        </div>
      </div>

      <svg
        width="74"
        height="74"
        viewBox="0 0 74 74"
        style={{ transform: `translateY(${cursorY}px) scale(${tapDip})`, flexShrink: 0 }}
      >
        <polygon
          points="14,8 56,36 36,41 48,62 38,67 26,46 14,58"
          fill={FED_PALETTE.inkDeep}
          stroke={FED_PALETTE.cardWhite}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
