import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const DigitalLoanPhoneGrid: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const sectors = [
    { name: "Personal", color: PALETTE.royal },
    { name: "Health", color: PALETTE.emerald },
    { name: "Education", color: PALETTE.ochre },
    { name: "Solar", color: PALETTE.flame },
  ];
  return (
    <WordRevealBox
      name="DigitalLoanPhoneGrid"
      shotStart={shotStart}
      triggerFrame={triggerFrame}
      from="bottom"
      sfx="pop.mp3"
      style={{ top: 728, left: 0, width: 984, height: 340 }}
    >
      {() => (
        <EditorialCard accent={PALETTE.emerald} style={{ height: "100%", justifyContent: "space-between", padding: "30px 40px" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
            12,749+ Merchant Touchpoints
          </div>
          <div style={{ display: "flex", gap: 18 }}>
            {sectors.map((s) => (
              <div
                key={s.name}
                style={{
                  flex: 1,
                  backgroundColor: PALETTE.bgTint,
                  border: `3px solid ${s.color}`,
                  borderRadius: 20,
                  padding: "24px 12px",
                  textAlign: "center",
                  fontFamily: FONT_BODY,
                  fontSize: 26,
                  fontWeight: 700,
                  color: s.color,
                }}
              >
                {s.name}
              </div>
            ))}
          </div>
        </EditorialCard>
      )}
    </WordRevealBox>
  );
};
