import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useSmoothCount, useWordPop } from "../motion";

export const MidnightClock1230Hero: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale, floatY } = useWordPop(shotStart, triggerFrame, true, 0);
  if (!visible) return null;

  const minAngle = 180 + Math.sin(elapsed * 0.14) * 5;
  const hourAngle = 15;
  const hrDisplay = "12";

  return (
    <div
      data-el="MidnightClock1230Hero"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 548,
        height: 520,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullionBright}`,
        padding: 40,
        transform: `translateY(${floatY}px) scale(${settleScale})`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.14} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            backgroundColor: FED_PALETTE.bullionBright,
            color: FED_PALETTE.inkDeep,
            fontFamily: FONT_BODY,
            fontSize: 25,
            fontWeight: 700,
            padding: "8px 18px",
            borderRadius: 999,
          }}
        >
          TONIGHT IST
        </span>
        {/* Custom Vector Midnight Clock */}
        <svg width="110" height="110" viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="48" fill={FED_PALETTE.cardWhite} stroke={FED_PALETTE.bullionBright} strokeWidth="5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="55"
              y1="13"
              x2="55"
              y2="20"
              stroke={FED_PALETTE.cobalt}
              strokeWidth="3"
              transform={`rotate(${deg} 55 55)`}
            />
          ))}
          <line
            x1="55"
            y1="55"
            x2="55"
            y2="28"
            stroke={FED_PALETTE.inkDeep}
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 55 55)`}
          />
          <line
            x1="55"
            y1="55"
            x2="55"
            y2="20"
            stroke={FED_PALETTE.ruby}
            strokeWidth="4.5"
            strokeLinecap="round"
            transform={`rotate(${minAngle} 55 55)`}
          />
          <circle cx="55" cy="55" r="6" fill={FED_PALETTE.bullion} />
        </svg>
      </div>

      <div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.96,
            color: FED_PALETTE.bullionSoft,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {hrDisplay}:30
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.06,
            marginTop: 10,
          }}
        >
          AM GOLD?
        </div>
      </div>

      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 27,
          fontWeight: 600,
          color: FED_PALETTE.cobaltSoft,
        }}
      >
        Fed Rate Decision • 9 Dec 2026
      </div>
    </div>
  );
};
