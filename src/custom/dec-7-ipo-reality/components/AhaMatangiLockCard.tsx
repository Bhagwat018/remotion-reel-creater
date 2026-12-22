import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const AhaMatangiLockCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 982);
  if (!visible) return null;

  return (
    <div
      data-el="AhaMatangiLockCard"
      style={{
        position: "absolute",
        top: 680,
        left: SAFE.left,
        right: SAFE.right,
        padding: "36px 40px",
        borderRadius: 30,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div style={{ padding: "26px 24px", borderRadius: 22, backgroundColor: PALETTE.jadeSoft, border: `2.5px solid ${PALETTE.jade}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.jade }}>MONOMARK</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.jade, marginTop: 6 }}>+24%</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
          100% Fresh • Room Left
        </div>
      </div>

      <div style={{ padding: "26px 24px", borderRadius: 22, backgroundColor: PALETTE.vermilionSoft, border: `2.5px solid ${PALETTE.vermilion}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilion }}>MATANGI</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.vermilion, marginTop: 6 }}>0%</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
          218x • Full Valuation
        </div>
      </div>
    </div>
  );
};
