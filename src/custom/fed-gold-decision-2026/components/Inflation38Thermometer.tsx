import React from "react";
import { interpolate } from "remotion";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const Inflation38Thermometer: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const fillH = interpolate(elapsed, [0, 24], [80, 395], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bubbleY = (elapsed * 3) % 80;

  return (
    <div
      data-el="Inflation38Thermometer"
      style={{
        position: "absolute",
        top: 164,
        left: 0,
        width: 456,
        height: 826,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.ruby}`,
        padding: 40,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.ruby }}>
        US INFLATION METER
      </div>

      {/* Tall Vector Glass Thermometer */}
      <svg width="260" height="540" viewBox="0 0 260 540">
        {/* Outer glass stem */}
        <rect x="88" y="24" width="64" height="400" rx="32" fill={FED_PALETTE.bgMist} stroke={FED_PALETTE.lineBold} strokeWidth="5" />
        {/* Mercury rise column */}
        <rect x="102" y={420 - fillH} width="36" height={fillH + 14} rx="18" fill={FED_PALETTE.ruby} />
        {/* Rising heat bubble inside bulb */}
        <circle cx="120" cy={450 - bubbleY * 0.4} r="6" fill={FED_PALETTE.rubySoft} opacity="0.7" />
        {/* Bulb */}
        <circle cx="120" cy="462" r="54" fill={FED_PALETTE.ruby} stroke={FED_PALETTE.lineBold} strokeWidth="5" />
        <circle cx="104" cy="446" r="14" fill="#FB7185" opacity="0.6" />
        {/* Tick marks */}
        <line x1="160" y1="240" x2="194" y2="240" stroke={FED_PALETTE.mint} strokeWidth="5" strokeLinecap="round" />
        <text x="202" y="248" fill={FED_PALETTE.mint} fontFamily={FONT_DISPLAY} fontSize="26" fontWeight="800">
          2%
        </text>
        <line x1="160" y1="74" x2="194" y2="74" stroke={FED_PALETTE.ruby} strokeWidth="5" strokeLinecap="round" />
        <text x="202" y="82" fill={FED_PALETTE.ruby} fontFamily={FONT_DISPLAY} fontSize="26" fontWeight="800">
          3.8%
        </text>
      </svg>

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.inkDeep, textAlign: "center" }}>
        Mehangai 2% Goal Se Bahut Upar
      </div>
    </div>
  );
};
