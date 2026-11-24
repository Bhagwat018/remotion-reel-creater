import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneLayout } from "../../components/SceneLayout";

export interface NtpcCleanGridSceneProps {
  id?: string;
  leadIn?: string;
  headline?: string;
  sub?: string;
  brollVideo?: string;
  durationInFrames: number;
}

export const NtpcCleanGridScene: React.FC<NtpcCleanGridSceneProps> = ({
  id,
  leadIn = "🔋 60 GW SOVEREIGN GREEN CAPACITY",
  headline = "3,300 MW TO 60,000 MW! *INDIA KI LARGEST CLEAN ENERGY PSU*",
  sub = "Targeting 60 Gigawatt Renewable Energy by 2032",
  brollVideo = "broll/thermal_power_plant_electricity.mp4",
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = interpolate(
    spring({ frame, fps, config: { damping: 12, stiffness: 130 } }),
    [0, 1],
    [0.90, 1]
  );

  // Animated counter for target megawatts (3,300 -> 60,000)
  const mwProgress = Math.round(
    interpolate(frame, [0, 50], [3300, 60000], {
      extrapolateRight: "clamp",
    })
  );

  const multiplierProgress = interpolate(frame, [0, 50], [1.0, 18.2], {
    extrapolateRight: "clamp",
  }).toFixed(1);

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
          gap: 24,
          transform: `scale(${entrance})`,
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.96)",
            borderRadius: 24,
            border: "3px solid #10b981",
            boxShadow: `0 18px 48px rgba(0,0,0,0.85), 0 0 40px rgba(16, 185, 129, ${0.25 + glowPulse * 0.25})`,
            padding: "36px 32px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top laser accent line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: "linear-gradient(90deg, #10b981, #06b6d4, #f59e0b)",
            }}
          />

          {/* Telemetry Tag */}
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
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 18,
                fontWeight: 800,
                color: "#10b981",
                letterSpacing: 2,
              }}
            >
              ⚡ [ 2032 RENEWABLE TARGET // 18.2X SURGE ]
            </div>
            <div
              style={{
                backgroundColor: "rgba(6, 182, 212, 0.15)",
                border: "1px solid #06b6d4",
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 900,
                color: "#06b6d4",
              }}
            >
              60 GW GOAL
            </div>
          </div>

          {/* Metrics comparison */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: 28,
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#94a3b8",
                  marginBottom: 8,
                }}
              >
                EXPANSION TRAJECTORY
              </div>
              <div
                style={{
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#ffffff",
                  letterSpacing: -1,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 12,
                }}
              >
                {mwProgress.toLocaleString("en-IN")}{" "}
                <span style={{ fontSize: 30, color: "#10b981", fontWeight: 800 }}>
                  MW
                </span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 19,
                  color: "#cbd5e1",
                  fontWeight: 600,
                  lineHeight: 1.4,
                }}
              >
                Operational 3.3 GW se 60 GW mega clean energy scale-up!
              </div>
            </div>

            {/* Radar Circular Visual */}
            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.8)",
                borderRadius: 20,
                border: "2px solid rgba(16, 185, 129, 0.4)",
                padding: "24px 20px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#06b6d4",
                  letterSpacing: -1,
                }}
              >
                {multiplierProgress}x
              </div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#ffffff",
                  marginTop: 6,
                  letterSpacing: 1,
                }}
              >
                CAPACITY MULTIPLIER
              </div>
              <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4 }}>
                Govt Clean Energy Drive
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Badges */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <div
            style={{
              backgroundColor: "rgba(10, 18, 30, 0.94)",
              borderRadius: 16,
              border: "2px solid #10b981",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{ fontSize: 28 }}>☀️</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }}>SOLAR & WIND</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#ffffff" }}>PAN-INDIA PORTFOLIO</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(10, 18, 30, 0.94)",
              borderRadius: 16,
              border: "2px solid #f59e0b",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{ fontSize: 28 }}>🏛️</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>SOVEREIGN BACKING</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#ffffff" }}>PSU EXCELLENCE</div>
            </div>
          </div>
        </div>
      </div>
    </SceneLayout>
  );
};
