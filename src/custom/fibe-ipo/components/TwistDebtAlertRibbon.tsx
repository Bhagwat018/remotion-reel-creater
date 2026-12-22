import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, PulsingOrbDot, WordRevealBox } from "./MotionPrimitives";

export const TwistDebtAlertRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="TwistDebtAlertRibbon"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="top"
    sfx="whoosh.mp3"
    style={{ top: 12, left: 0, width: 984, height: 210 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.flame} bg={PALETTE.flameSoft} style={{ height: "100%", justifyContent: "space-between", padding: "26px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <PillTag text="PAR KARZ DEKHO" bg={PALETTE.flame} color={PALETTE.surface} />
          <PulsingOrbDot color={PALETTE.flame} size={20} />
        </div>
        <FitHeading text="Company Par Karz Bhi Tezi Se Badha" maxWidth={880} maxSize={52} minSize={40} />
      </EditorialCard>
    )}
  </WordRevealBox>
);
