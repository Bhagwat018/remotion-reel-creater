import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ForgeSaveCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const pulse = 1 + Math.sin(frame * 0.25) * 0.05;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "170px 64px 280px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          transform: `scale(${cardIn})`,
          background: "rgba(22, 27, 36, 0.94)",
          border: "2px solid #38BDF8",
          borderRadius: 28,
          padding: "44px 48px",
          textAlign: "center",
          width: "100%",
          maxWidth: 820,
        }}
      >
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 38, fontWeight: 900, color: "#F8FAFC" }}>
          SASTA YA MEHENGA?
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 28, color: "#94A3B8", marginTop: 12 }}>
          Comment mein apna view batao!
        </div>
      </div>

      <div
        style={{
          marginTop: 44,
          transform: `scale(${pulse})`,
          background: "linear-gradient(90deg, #FF6B2B, #F59E0B)",
          color: "#0E1117",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 900,
          fontSize: 40,
          padding: "22px 54px",
          borderRadius: 999,
          boxShadow: "0 18px 48px rgba(255, 107, 43, 0.45)",
        }}
      >
        FOLLOW TECH WITH GENZ
      </div>

      <div
        style={{
          marginTop: 32,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 22,
          color: "#64748B",
        }}
      >
        Source: SEBI / DRHP, Dec 2026
      </div>
    </div>
  );
};
