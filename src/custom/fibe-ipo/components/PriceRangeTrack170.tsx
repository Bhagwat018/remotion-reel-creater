import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const PriceRangeTrack170: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="PriceRangeTrack170"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="switch.wav"
    style={{ top: 368, left: 0, width: 984, height: 420 }}
  >
    {({ elapsed }) => {
      const pct = interpolate(elapsed, [0, 28], [12, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const currentPrice = Math.round(interpolate(pct, [12, 100], [170, 179]));
      return (
        <EditorialCard accent={PALETTE.royal} shadowColor={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.royal, fontVariantNumeric: "tabular-nums" }}>
              ₹170 – ₹{currentPrice}
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
              per equity share
            </div>
          </div>

          <div style={{ position: "relative", paddingTop: 28, paddingBottom: 18 }}>
            <div style={{ height: 28, borderRadius: 999, backgroundColor: PALETTE.bgTint, border: `3px solid ${PALETTE.borderInk}`, overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.royal}, ${PALETTE.emerald})` }} />
            </div>
            <div
              style={{
                position: "absolute",
                top: 12,
                left: `calc(${pct}% - 30px)`,
                width: 60,
                height: 60,
                borderRadius: "50%",
                backgroundColor: PALETTE.ochre,
                border: `5px solid ${PALETTE.borderInk}`,
                boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
            <span>Floor Price: ₹170</span>
            <span style={{ color: PALETTE.emerald }}>Cap Price: ₹179</span>
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
