import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PriceBandSlider: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const sliderProgress = interpolate(frame, [10, 50], [0, 1], { extrapolateRight: "clamp" });
  const currentPrice = Math.round(interpolate(sliderProgress, [0, 1], [400, 422]));
  const chip1 = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 12, stiffness: 170 } });
  const chip2 = spring({ frame: Math.max(0, frame - 36), fps, config: { damping: 12, stiffness: 170 } });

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
          fontSize: 30,
          color: "#38BDF8",
          letterSpacing: 3,
          marginBottom: 24,
        }}
      >
        IPO PRICE BAND
      </div>

      {/* Price Slider Card */}
      <div
        style={{
          width: "100%",
          maxWidth: 880,
          background: "rgba(22, 27, 36, 0.92)",
          border: "2px solid rgba(56, 189, 248, 0.4)",
          borderRadius: 28,
          padding: "48px 44px",
          transform: `scale(${cardIn})`,
          boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 28,
          }}
        >
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 32, color: "#94A3B8", fontWeight: 700 }}>
            ₹400
          </span>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 78, color: "#FF6B2B", fontWeight: 900 }}>
            ₹{currentPrice}
          </span>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 32, color: "#38BDF8", fontWeight: 700 }}>
            ₹422
          </span>
        </div>

        {/* Track */}
        <div
          style={{
            width: "100%",
            height: 22,
            borderRadius: 999,
            background: "#1E293B",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${sliderProgress * 100}%`,
              height: "100%",
              background: "linear-gradient(90deg, #38BDF8, #FF6B2B)",
              borderRadius: 999,
            }}
          />
        </div>
      </div>

      {/* Component Chips */}
      <div style={{ display: "flex", gap: 24, marginTop: 44, width: "100%", maxWidth: 880 }}>
        <div
          style={{
            flex: 1,
            transform: `scale(${chip1})`,
            background: "rgba(56, 189, 248, 0.12)",
            border: "2px solid #38BDF8",
            borderRadius: 20,
            padding: "28px 24px",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 800, color: "#F8FAFC" }}>
            RAILWAY
          </div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 24, color: "#94A3B8", marginTop: 8 }}>
            Precision Components
          </div>
        </div>

        <div
          style={{
            flex: 1,
            transform: `scale(${chip2})`,
            background: "rgba(255, 107, 43, 0.12)",
            border: "2px solid #FF6B2B",
            borderRadius: 20,
            padding: "28px 24px",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 800, color: "#F8FAFC" }}>
            INDUSTRIAL
          </div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 24, color: "#94A3B8", marginTop: 8 }}>
            Heavy Engineering
          </div>
        </div>
      </div>
    </div>
  );
};
