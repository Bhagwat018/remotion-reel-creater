import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const CompanyVaultDoorCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="CompanyVaultDoorCard"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="pop.mp3"
    style={{ top: 12, right: 0, width: 444, height: 836 }}
  >
    {({ elapsed }) => {
      const rot = (elapsed * 1.6) % 360;
      return (
        <EditorialCard accent={PALETTE.royal} bg={PALETTE.bgTint} style={{ height: "100%", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
            COMPANY VAULT
          </div>

          <svg width="240" height="240" viewBox="0 0 240 240">
            <rect x="24" y="24" width="192" height="192" rx="34" fill={PALETTE.surface} stroke={PALETTE.borderInk} strokeWidth="6" />
            <circle cx="120" cy="120" r="66" fill={PALETTE.royalSoft} stroke={PALETTE.royal} strokeWidth="6" />
            <g transform={`translate(120, 120) rotate(${rot})`}>
              <line x1="-46" y1="0" x2="46" y2="0" stroke={PALETTE.borderInk} strokeWidth="8" strokeLinecap="round" />
              <line x1="0" y1="-46" x2="0" y2="46" stroke={PALETTE.borderInk} strokeWidth="8" strokeLinecap="round" />
              <circle cx="0" cy="0" r="16" fill={PALETTE.royal} />
            </g>
          </svg>

          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.flame }}>
            ~₹668 Cr Bypassed
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
