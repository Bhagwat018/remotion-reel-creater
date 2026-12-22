import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const MidpointProfitFlash: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="MidpointProfitFlash"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="whoosh.mp3"
    style={{ top: 12, left: 0, width: 984, height: 260 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.emerald} bg={PALETTE.emeraldSoft} style={{ height: "100%", justifyContent: "space-between", padding: "30px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <PillTag text="MIDPOINT CHECK • FY26 MUNAFA" bg={PALETTE.emerald} color={PALETTE.surface} />
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.emerald }}>RHP Audited</span>
        </div>
        <FitHeading text="Pichle Saal Munafa Dugna Hua" maxWidth={880} maxSize={58} minSize={44} />
      </EditorialCard>
    )}
  </WordRevealBox>
);
