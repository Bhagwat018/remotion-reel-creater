import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const EduJankariShield: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="EduJankariShield"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="pop.mp3"
    style={{ top: 12, left: 0, width: 984, height: 616 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.royal} shadowColor={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
        <PillTag text="EDUCATIONAL ONLY" bg={PALETTE.royalSoft} color={PALETTE.royal} />

        <svg width="160" height="170" viewBox="0 0 160 170">
          <path d="M80 12 L142 36 V84 C142 126 112 150 80 162 C48 150 18 126 18 84 V36 Z" fill={PALETTE.royalSoft} stroke={PALETTE.royal} strokeWidth="6" />
          <path d="M52 86 L72 106 L110 64" fill="none" stroke={PALETTE.emerald} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <FitHeading text="Ye Sirf Jankari Hai" maxWidth={860} maxSize={64} minSize={48} />

        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Hum SEBI-registered adviser nahi hain
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
