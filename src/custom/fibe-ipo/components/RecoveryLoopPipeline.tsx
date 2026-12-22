import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const RecoveryLoopPipeline: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="RecoveryLoopPipeline"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="switch.wav"
    style={{ top: 480, left: 0, width: 984, height: 368 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", padding: "32px 40px" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
          Tez Vasooli ➔ Tez Munafa
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          {[
            { t: "1. Fast Loan", s: "95% Automated", c: PALETTE.royal },
            { t: "2. EMI Vasooli", s: "99.4% Timely", c: PALETTE.emerald },
            { t: "3. 2X Profit", s: "₹257 Cr PAT", c: PALETTE.ochre },
          ].map((step) => (
            <div
              key={step.t}
              style={{
                flex: 1,
                backgroundColor: PALETTE.bgTint,
                border: `3px solid ${step.c}`,
                borderRadius: 22,
                padding: "24px 18px",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, color: step.c }}>{step.t}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.ink, marginTop: 8 }}>{step.s}</div>
            </div>
          ))}
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
