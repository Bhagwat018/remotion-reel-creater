import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const PuraneMalikBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="PuraneMalikBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 205,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.vermilionSoft,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 28,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.vermilion }}>
          PURANE MALIK LE JAYENGE
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink, marginTop: 8 }}>
          Purane shareholders apna hissa bechkar nikal rahe hain
        </div>
      </div>
    </div>
  );
};
