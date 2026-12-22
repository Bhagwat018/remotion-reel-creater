import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const HookTensionTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const waveShift = (elapsed * 6) % 80;

  return (
    <div
      data-el="HookTensionTag"
      style={{
        position: "absolute",
        top: 556,
        left: 0,
        width: 604,
        height: 434,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobaltSoft}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 40 + floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="switch.wav" volume={0.13} />

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: FED_PALETTE.ruby,
          }}
        />
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.ruby }}>
          MARKET TENSION
        </span>
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.08 }}>
        KYUN HIL SAKTA HAI GOLD?
      </div>

      {/* Animated Volatility ECG Line */}
      <svg width="510" height="86" viewBox="0 0 510 86">
        <path
          d={`M 0 46 L ${90 - waveShift * 0.2} 46 L 130 14 L 165 76 L 205 22 L 245 64 L 290 36 L 340 54 L 390 18 L 430 68 L 510 46`}
          fill="none"
          stroke={FED_PALETTE.bullion}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        Rate nahi, asli twist kuch aur hai
      </div>
    </div>
  );
};
