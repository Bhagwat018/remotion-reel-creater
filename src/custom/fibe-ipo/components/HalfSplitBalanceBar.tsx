import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const HalfSplitBalanceBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="HalfSplitBalanceBar"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="switch.wav"
    style={{ top: 12, left: 0, width: 516, height: 836 }}
  >
    {({ elapsed }) => {
      const outPct = interpolate(elapsed, [0, 22], [10, 47], { extrapolateRight: "clamp" });
      const inPct = 100 - outPct;
      return (
        <EditorialCard accent={PALETTE.ink} shadowColor={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between" }}>
          <PillTag text="PLAIN MEANING" bg={PALETTE.royalSoft} color={PALETTE.royal} maxWidth={340} />
          <FitHeading text="Aadha Paisa Bahar!" maxWidth={420} maxSize={58} minSize={44} />

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.flame }}>
              Exit (OFS): ~{Math.round(outPct)}%
            </div>
            <div style={{ height: 42, borderRadius: 14, overflow: "hidden", border: `3px solid ${PALETTE.borderInk}`, display: "flex" }}>
              <div style={{ width: `${outPct}%`, backgroundColor: PALETTE.flame }} />
              <div style={{ width: `${inPct}%`, backgroundColor: PALETTE.emerald }} />
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.emerald, textAlign: "right" }}>
              Company: ~{Math.round(inPct)}%
            </div>
          </div>

          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
            Business expansion mein sirf bacha hua hissa lagega
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
