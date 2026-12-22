import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const SwpIdentityEmblem: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const rotX = interpolate(spr, [0, 1], [65, 0]);
  const gearRot = localFrame * 1.8;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 210,
        padding: "32px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 16px 36px rgba(0, 135, 90, 0.22)",
        transform: `perspective(900px) rotateX(${rotX}deg)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="switch.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.jadeSoft }}>
          STEP 2 • REVERSE CASH FLOW
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 64, lineHeight: 1.02 }}>
          SWP = MONTHLY SALARY
        </div>
      </div>

      <svg width="110" height="110" viewBox="0 0 110 110">
        <g transform={`translate(55,55) rotate(${gearRot})`}>
          <circle cx="0" cy="0" r="38" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeDasharray="16 8" />
          <circle cx="0" cy="0" r="18" fill={PALETTE.jadeSoft} />
        </g>
        <text x="55" y="64" textAnchor="middle" fill={PALETTE.ink} fontFamily={FONT_HEADING} fontWeight="800" fontSize="24">₹</text>
      </svg>
    </div>
  );
};
