import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitFontSize, SfxHit, useWordTrigger } from "../motion";

export const TwistPivotBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const title = "Opposition Ka Bada Twist!";
  const titleSize = fitFontSize(title, FONT_HEADING, 700, 880, 58, 42);
  const rot = Math.sin(elapsed * 0.08) * 0.8;

  return (
    <div
      data-el="TwistPivotBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.civicBlue,
          color: PALETTE.surface,
          borderRadius: 28,
          border: `4px solid ${PALETTE.borderDark}`,
          boxShadow: `8px 8px 0px ${PALETTE.marigold}`,
          padding: "32px 40px",
          transform: `rotate(${rot}deg)`,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.marigoldSoft }}>
          DECISIVE COALITION SHIFT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: titleSize, fontWeight: 700 }}>
          {title}
        </div>
      </div>

      {/* Placeholder canvas stage replaced sequentially by DMK + NCP + Bridge */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `3.5px dashed ${PALETTE.civicBlue}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.ink, textAlign: "center" }}>
          Allies + Opposition Support
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted, textAlign: "center" }}>
          240 se aage badhkar 353+ kaise pahunche?
        </div>
      </div>
    </div>
  );
};
