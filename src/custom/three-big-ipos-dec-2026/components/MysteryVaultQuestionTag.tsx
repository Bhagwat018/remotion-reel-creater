import React from "react";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const MysteryVaultQuestionTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const wiggle = Math.sin(elapsed * 0.22) * 3;

  return (
    <div
      data-el="MysteryVaultQuestionTag"
      style={{
        position: "absolute",
        top: 850,
        left: 120,
        width: 744,
        height: 185,
        transform: `scale(${settleScale}) rotate(${wiggle}deg)`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.violet,
          color: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 26,
          padding: "28px 40px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: `8px 8px 0px ${PALETTE.borderDark}`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800 }}>
          ASLI SACH DEKHO
        </div>
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: "50%",
            backgroundColor: PALETTE.surface,
            color: PALETTE.violet,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_HEADING,
            fontSize: 56,
            fontWeight: 800,
          }}
        >
          ?
        </div>
      </div>
    </div>
  );
};
