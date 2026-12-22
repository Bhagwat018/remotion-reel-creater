import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const MatlabRealityPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="MatlabRealityPill"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="top"
    sfx="pop.mp3"
    style={{ top: 12, left: 0, width: 984, height: 205 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", padding: "24px 40px" }}>
        <PillTag text="MATLAB SEEDHI BAAT" bg={PALETTE.royalSoft} color={PALETTE.royal} />
        <FitHeading text="Munafe Ke Saath Karz Ka Bojh Badha" maxWidth={880} maxSize={50} minSize={38} />
      </EditorialCard>
    )}
  </WordRevealBox>
);
