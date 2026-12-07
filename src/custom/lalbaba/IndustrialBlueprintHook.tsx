import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const IndustrialBlueprintHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gearSpin = frame * 1.6;
  const badgeScale = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const titleY = interpolate(
    spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 150 } }),
    [0, 1],
    [60, 0]
  );
  const titleOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const amountVal = Math.round(interpolate(frame, [6, 36], [0, 967], { extrapolateRight: "clamp" }));
  const sharePulse = 1 + Math.sin(frame * 0.22) * 0.04;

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
        position: "relative",
      }}
    >
      {/* Top Blueprint Tag */}
      <div
        style={{
          transform: `scale(${badgeScale})`,
          background: "rgba(255, 107, 43, 0.14)",
          border: "2px solid #FF6B2B",
          borderRadius: 999,
          padding: "12px 32px",
          color: "#FF6B2B",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: 28,
          letterSpacing: 3,
          marginBottom: 40,
        }}
      >
        ENGINEERING IPO ALERT
      </div>

      {/* Rotating Steel Gear + Railway Track SVG */}
      <div style={{ position: "relative", width: 260, height: 260, marginBottom: 36 }}>
        <svg
          width="260"
          height="260"
          viewBox="0 0 260 260"
          style={{ transform: `rotate(${gearSpin}deg)` }}
        >
          <circle cx="130" cy="130" r="88" fill="none" stroke="#38BDF8" strokeWidth="6" strokeDasharray="18 12" />
          <circle cx="130" cy="130" r="54" fill="rgba(56, 189, 248, 0.1)" stroke="#FF6B2B" strokeWidth="5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={deg}
              x="120"
              y="14"
              width="20"
              height="26"
              rx="4"
              fill="#38BDF8"
              transform={`rotate(${deg} 130 130)`}
            />
          ))}
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 900,
            fontSize: 34,
            color: "#F8FAFC",
          }}
        >
          ₹422
        </div>
      </div>

      {/* Main Hook Headline */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 900,
            fontSize: 92,
            lineHeight: 1.0,
            color: "#F8FAFC",
            letterSpacing: -2,
          }}
        >
          ₹{amountVal} CR
        </div>
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: 48,
            color: "#38BDF8",
            marginTop: 14,
          }}
        >
          LALBABA ENGINEERING
        </div>
      </div>

      {/* Question Pill */}
      <div
        style={{
          marginTop: 44,
          transform: `scale(${sharePulse})`,
          background: "#FF6B2B",
          color: "#0E1117",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 900,
          fontSize: 38,
          padding: "18px 44px",
          borderRadius: 16,
          boxShadow: "0 16px 40px rgba(255, 107, 43, 0.35)",
        }}
      >
        SASTA YA MEHENGA?
      </div>
    </div>
  );
};
