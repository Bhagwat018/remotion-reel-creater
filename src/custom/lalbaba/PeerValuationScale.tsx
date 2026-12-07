import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PeerValuationScale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tilt = interpolate(Math.sin(frame * 0.1), [-1, 1], [-5, 5]);
  const leftIn = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const rightIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 160 } });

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
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: 32,
          color: "#38BDF8",
          letterSpacing: 3,
          marginBottom: 40,
        }}
      >
        BEFORE YOU DECIDE
      </div>

      {/* Animated Balance Beam */}
      <div
        style={{
          width: "100%",
          maxWidth: 860,
          display: "flex",
          gap: 28,
          transform: `rotate(${tilt * 0.4}deg)`,
        }}
      >
        <div
          style={{
            flex: 1,
            transform: `scale(${leftIn})`,
            background: "rgba(255, 107, 43, 0.14)",
            border: "3px solid #FF6B2B",
            borderRadius: 24,
            padding: "40px 28px",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 42, fontWeight: 900, color: "#FF6B2B" }}>
            GMP TREND
          </div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 26, color: "#CBD5E1", marginTop: 12 }}>
            Grey Market Signal
          </div>
        </div>

        <div
          style={{
            flex: 1,
            transform: `scale(${rightIn})`,
            background: "rgba(56, 189, 248, 0.14)",
            border: "3px solid #38BDF8",
            borderRadius: 24,
            padding: "40px 28px",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 42, fontWeight: 900, color: "#38BDF8" }}>
            PEER P/E
          </div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 26, color: "#CBD5E1", marginTop: 12 }}>
            Valuation Compare
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 48,
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: 36,
          color: "#F8FAFC",
          background: "#1E293B",
          border: "2px solid #475569",
          borderRadius: 16,
          padding: "18px 40px",
        }}
      >
        COMPARE BOTH FIRST
      </div>
    </div>
  );
};
