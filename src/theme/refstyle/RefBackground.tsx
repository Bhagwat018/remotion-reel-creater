import React from "react";
import { REF_COLORS } from "./tokens";

export const RefBackground: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${REF_COLORS.bgTop} 0%, ${REF_COLORS.bgMid} 45%, ${REF_COLORS.bgBot} 100%)`,
        pointerEvents: "none",
      }}
    >
      {/* Subtle 9% edge vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0.22) 0%, rgba(24,36,32,0.09) 100%)",
        }}
      />
    </div>
  );
};
