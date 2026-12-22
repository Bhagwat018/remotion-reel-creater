import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const MatlabConsensusBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  return (
    <div
      data-el="MatlabConsensusBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 136,
        backgroundColor: FED_PALETTE.mint,
        color: FED_PALETTE.cardWhite,
        borderRadius: 28,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "0 40px",
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.13} />
      <span style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800 }}>
        MATLAB: ALREADY PRICED IN
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.mintSoft }}>
        CME FEDWATCH
      </span>
    </div>
  );
};
