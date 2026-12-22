import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const FreshBucketSplitHeader: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="FreshBucketSplitHeader" style={{ position: "absolute", top: 0, left: 0, width: 984, height: 210, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", boxShadow: `8px 8px 0px ${PALETTE.cobalt}` }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
          NAYE PAISE SE BHI KARZ!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>
          Atomberg ke fresh issue mein se bhi loan chukega
        </div>
      </div>
    </div>
  );
};
