import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const InfraBoomTower: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bars = [
    { label: "INFRA", height: 220, color: "#38BDF8", delay: 0 },
    { label: "RAIL", height: 300, color: "#FF6B2B", delay: 8 },
    { label: "MFG", height: 370, color: "#22C55E", delay: 16 },
  ];

  const badgeIn = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 160 } });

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
          color: "#FF6B2B",
          letterSpacing: 3,
          marginBottom: 16,
        }}
      >
        INFRA & MFG BOOM
      </div>

      <div
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 900,
          fontSize: 64,
          color: "#F8FAFC",
          marginBottom: 48,
        }}
      >
        ₹967 CR MAINBOARD
      </div>

      {/* Rising Industrial Bars */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 44,
          height: 400,
          width: "100%",
          maxWidth: 760,
          borderBottom: "4px solid #334155",
          paddingBottom: 16,
        }}
      >
        {bars.map((bar) => {
          const prog = spring({
            frame: Math.max(0, frame - bar.delay),
            fps,
            config: { damping: 13, stiffness: 140 },
          });
          const h = interpolate(prog, [0, 1], [0, bar.height]);
          return (
            <div key={bar.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 150 }}>
              <div
                style={{
                  width: 120,
                  height: h,
                  background: `linear-gradient(180deg, ${bar.color}, rgba(14,17,23,0.4))`,
                  border: `3px solid ${bar.color}`,
                  borderRadius: "18px 18px 4px 4px",
                  boxShadow: `0 0 32px ${bar.color}44`,
                }}
              />
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: 28,
                  color: "#F8FAFC",
                  marginTop: 16,
                }}
              >
                {bar.label}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 40,
          transform: `scale(${badgeIn})`,
          background: "rgba(34, 197, 94, 0.14)",
          border: "2px solid #22C55E",
          borderRadius: 999,
          padding: "14px 36px",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: 30,
          color: "#22C55E",
        }}
      >
        HIGH MARKET BUZZ
      </div>
    </div>
  );
};
