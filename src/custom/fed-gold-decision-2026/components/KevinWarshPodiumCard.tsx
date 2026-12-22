import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const KevinWarshPodiumCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const wave = (i: number) => 22 + Math.abs(Math.sin(elapsed * 0.3 + i)) * 34;

  return (
    <div
      data-el="KevinWarshPodiumCard"
      style={{
        position: "absolute",
        top: 0,
        left: 462,
        width: 522,
        height: 990,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 44}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: FED_PALETTE.cobaltSoft,
          color: FED_PALETTE.cobalt,
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          padding: "10px 20px",
          borderRadius: 999,
          alignSelf: "flex-start",
        }}
      >
        US FED CHAIR
      </div>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 66, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.02 }}>
          KEVIN WARSH
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate, marginTop: 14 }}>
          Inke har shabd par gold aur dollar react karte hain.
        </div>
      </div>

      {/* Live Voice Waveform Bars */}
      <div
        style={{
          backgroundColor: FED_PALETTE.bgMist,
          borderRadius: 24,
          border: `3px solid ${FED_PALETTE.lineBold}`,
          padding: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          height: 120,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: wave(i),
              borderRadius: 6,
              backgroundColor: i % 2 === 0 ? FED_PALETTE.cobalt : FED_PALETTE.bullion,
            }}
          />
        ))}
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 800, color: FED_PALETTE.bullion }}>
        TONE = MARKET TRIGGER
      </div>
    </div>
  );
};
