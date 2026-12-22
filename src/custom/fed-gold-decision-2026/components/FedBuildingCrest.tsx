import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const FedBuildingCrest: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const gavelAngle = Math.sin(elapsed * 0.25) * 8;

  return (
    <div
      data-el="FedBuildingCrest"
      style={{
        position: "absolute",
        top: 164,
        left: 0,
        width: 984,
        height: 530,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `12px 12px 0px ${FED_PALETTE.cobalt}`,
        padding: 42,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 36,
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      {/* Classical Federal Reserve Portico SVG */}
      <svg width="360" height="360" viewBox="0 0 360 360" style={{ flexShrink: 0 }}>
        <polygon points="180,32 332,116 28,116" fill={FED_PALETTE.cobalt} stroke={FED_PALETTE.lineBold} strokeWidth="5" strokeLinejoin="round" />
        <rect x="44" y="116" width="272" height="20" fill={FED_PALETTE.bullionBright} stroke={FED_PALETTE.lineBold} strokeWidth="4" />
        {[66, 114, 162, 210, 258].map((x) => (
          <rect key={x} x={x} y="136" width="28" height="148" rx="4" fill={FED_PALETTE.bgMist} stroke={FED_PALETTE.cobalt} strokeWidth="4" />
        ))}
        <rect x="28" y="284" width="304" height="24" rx="6" fill={FED_PALETTE.cobalt} stroke={FED_PALETTE.lineBold} strokeWidth="4" />
        <rect x="16" y="308" width="328" height="22" rx="6" fill={FED_PALETTE.inkDeep} />
        <text x="180" y="96" textAnchor="middle" fill={FED_PALETTE.cardWhite} fontFamily={FONT_DISPLAY} fontSize="28" fontWeight="800">
          FED RESERVE
        </text>
        {/* Animated policy gavel */}
        <g transform={`translate(286, 62) rotate(${gavelAngle})`}>
          <rect x="-18" y="-12" width="44" height="24" rx="6" fill={FED_PALETTE.bullion} stroke={FED_PALETTE.lineBold} strokeWidth="3.5" />
          <rect x="0" y="10" width="10" height="46" rx="4" fill={FED_PALETTE.inkDeep} />
        </g>
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.bullion }}>
          POLICY ANNOUNCEMENT
        </span>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.04 }}>
          BYAJ DAR FAISLA
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: FED_PALETTE.inkSlate, lineHeight: 1.35 }}>
          US Federal Reserve aaj naya interest rate aur 2027 plan batayega.
        </div>
      </div>
    </div>
  );
};
