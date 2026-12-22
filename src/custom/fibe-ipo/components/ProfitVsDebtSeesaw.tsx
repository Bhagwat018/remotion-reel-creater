import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const ProfitVsDebtSeesaw: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="ProfitVsDebtSeesaw"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="switch.wav"
    style={{ top: 238, left: 0, width: 984, height: 622 }}
  >
    {({ elapsed }) => {
      const tilt = 10 + Math.sin(elapsed * 0.14) * 3;
      return (
        <EditorialCard accent={PALETTE.royal} shadowColor={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
            <span style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.emerald }}>Munafa: ₹257 Cr</span>
            <span style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.flame }}>Karz: ₹4,258 Cr</span>
          </div>

          <svg width="780" height="320" viewBox="0 0 780 320">
            <polygon points="390,220 335,305 445,305" fill={PALETTE.borderInk} />
            <g transform={`translate(390, 210) rotate(${tilt})`}>
              <rect x="-320" y="-12" width="640" height="24" rx="12" fill={PALETTE.royal} stroke={PALETTE.borderInk} strokeWidth="4" />
              {/* Left pan: Profit */}
              <rect x="-295" y="-102" width="170" height="86" rx="16" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="4" />
              <text x="-210" y="-50" textAnchor="middle" fontFamily={FONT_HEADING} fontSize="28" fontWeight="800" fill={PALETTE.emerald}>
                ₹257 Cr
              </text>
              {/* Right pan: Debt */}
              <rect x="115" y="-130" width="190" height="114" rx="16" fill={PALETTE.flameSoft} stroke={PALETTE.flame} strokeWidth="4" />
              <text x="210" y="-62" textAnchor="middle" fontFamily={FONT_HEADING} fontSize="32" fontWeight="800" fill={PALETTE.flame}>
                ₹4,258 Cr
              </text>
            </g>
          </svg>

          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
            Lending business runs on borrowed capital
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
