import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, PulsingOrbDot, WordRevealBox } from "./MotionPrimitives";

export const AtkaLoanAlertBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="AtkaLoanAlertBanner"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="top"
    sfx="whoosh.mp3"
    style={{ top: 12, left: 0, width: 984, height: 225 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.flame} bg={PALETTE.flameSoft} style={{ height: "100%", justifyContent: "space-between", padding: "26px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <PillTag text="RISK CHECK • GROSS STAGE 3" bg={PALETTE.flame} color={PALETTE.surface} />
          <PulsingOrbDot color={PALETTE.flame} size={20} />
        </div>
        <FitHeading text="Atka Hua Loan Rokna Zaroori" maxWidth={880} maxSize={54} minSize={40} />
      </EditorialCard>
    )}
  </WordRevealBox>
);
