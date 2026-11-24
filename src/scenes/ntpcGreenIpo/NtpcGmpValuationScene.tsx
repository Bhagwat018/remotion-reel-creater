import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneLayout } from "../../components/SceneLayout";

export interface NtpcGmpValuationSceneProps {
  id?: string;
  leadIn?: string;
  headline?: string;
  sub?: string;
  brollVideo?: string;
  durationInFrames: number;
}

export const NtpcGmpValuationScene: React.FC<NtpcGmpValuationSceneProps> = ({
  id,
  leadIn = "⚠️ RISK-REWARD ASYMMETRY // GMP X-RAY",
  headline = "GMP SIRF ₹3! *100x P/E PAR LISTING GAIN EXPECT MAT KARNA*",
  sub = "Frozen 2.5% Gain vs High Valuation Multiplier",
  brollVideo = "broll/presenter/presenter_rule_explaining.mp4",
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = interpolate(
    spring({ frame, fps, config: { damping: 12, stiffness: 130 } }),
    [0, 1],
    [0.90, 1]
  );

  const pulse = Math.sin(frame * 0.22) * 0.05 + 1;
  const glowPulse = (Math.sin(frame * 0.16) + 1) * 0.5;

  return (
    <SceneLayout
      id={id}
      leadIn={leadIn}
      headline={headline}
      brollVideo={brollVideo}
      durationInFrames={durationInFrames}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          transform: `scale(${entrance})`,
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
        }}
      >
        {/* Main Card: Cold GMP Reality & PE Battle */}
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.96)",
            borderRadius: 24,
            border: "3px solid #ef4444",
            boxShadow: `0 18px 48px rgba(0,0,0,0.85), 0 0 40px rgba(239, 68, 68, ${0.25 + glowPulse * 0.25})`,
            padding: "32px 30px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top Laser Accent */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: "linear-gradient(90deg, #ef4444, #f59e0b, #10b981)",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
              borderBottom: "1px solid rgba(255,255,255,0.12)",
              paddingBottom: 14,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: "#ef4444",
                letterSpacing: 2,
              }}
            >
              ⚠️ [ COLD GMP REALITY CHECK ]
            </div>
            <div
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.2)",
                border: "1px solid #ef4444",
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 900,
                color: "#ef4444",
              }}
            >
              STRICT AVOID 1-DAY
            </div>
          </div>

          {/* GMP Metric and PE Battle Pods */}
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.3fr", gap: 24 }}>
            {/* Frozen GMP Meter */}
            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.85)",
                borderRadius: 18,
                border: "2px solid rgba(239, 68, 68, 0.6)",
                padding: "24px 20px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 800, color: "#94a3b8" }}>
                GREY MARKET PREMIUM
              </div>
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 900,
                  color: "#ef4444",
                  marginTop: 6,
                }}
              >
                ₹3
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 900,
                  color: "#f59e0b",
                  marginTop: 4,
                }}
              >
                ~2.5% LISTING GAIN
              </div>
              <div style={{ fontSize: 13, color: "#cbd5e1", marginTop: 8 }}>
                FROZEN LISTING REALITY
              </div>
            </div>

            {/* PE Valuation Multiplier Comparison */}
            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.85)",
                borderRadius: 18,
                border: "2px solid rgba(245, 158, 11, 0.5)",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 800, color: "#f59e0b" }}>
                P/E VALUATION BENCHMARK
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 800 }}>
                <span style={{ color: "#ffffff" }}>NTPC Green:</span>
                <span style={{ color: "#ef4444" }}>~100x P/E</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700 }}>
                <span style={{ color: "#94a3b8" }}>Adani Green:</span>
                <span style={{ color: "#06b6d4" }}>~250x P/E</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700 }}>
                <span style={{ color: "#94a3b8" }}>Tata Power:</span>
                <span style={{ color: "#10b981" }}>~35x P/E</span>
              </div>
            </div>
          </div>
        </div>

        {/* Danger Warning Banner */}
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.94)",
            borderRadius: 16,
            border: "2px solid #ef4444",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
            transform: `scale(${pulse})`,
          }}
        >
          <div style={{ fontSize: 32 }}>🛑</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#ef4444" }}>
              RETAIL INVESTOR WARNING
            </div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#ffffff" }}>
              NO LISTING POP • LIC JAISA TRAP HO SAKTA HAI
            </div>
          </div>
        </div>
      </div>
    </SceneLayout>
  );
};
