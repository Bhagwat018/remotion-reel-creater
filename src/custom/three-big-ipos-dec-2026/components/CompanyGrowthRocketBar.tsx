import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const CompanyGrowthRocketBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const bars = [140, 210, 290, 380];

  return (
    <div
      data-el="CompanyGrowthRocketBar"
      style={{
        position: "absolute",
        top: 150,
        left: 0,
        width: 984,
        height: 515,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 32,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: `10px 10px 0px ${PALETTE.cobalt}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink }}>
            Company Badhti Hai?
          </div>
          <span
            style={{
              backgroundColor: PALETTE.cobaltSoft,
              color: PALETTE.cobalt,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              padding: "8px 18px",
              borderRadius: 99,
            }}
          >
            EXPECTATION
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 36, height: 320, paddingTop: 20 }}>
          {bars.map((h, i) => {
            const grow = interpolate(elapsed, [i * 3, i * 3 + 16], [0.2, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h * grow,
                  backgroundColor: i === 3 ? PALETTE.cobalt : PALETTE.cobaltSoft,
                  border: `3px solid ${PALETTE.borderDark}`,
                  borderRadius: "18px 18px 8px 8px",
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
