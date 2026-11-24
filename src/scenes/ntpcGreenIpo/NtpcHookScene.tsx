import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneLayout } from "../../components/SceneLayout";

export interface NtpcHookSceneProps {
  id?: string;
  leadIn?: string;
  headline?: string;
  sub?: string;
  brollVideo?: string;
  durationInFrames: number;
}

export const NtpcHookScene: React.FC<NtpcHookSceneProps> = ({
  id,
  leadIn = "⚡ ₹10,000 CR MEGA PSU IPO • 2026",
  headline = "NTPC GREEN ENERGY IPO! *₹10,000 CR TRAP YA WEALTH GEM?*",
  sub = "India's Biggest Sovereign Clean Energy Play",
  brollVideo = "broll/presenter/presenter_hook_speaking.mp4",
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = interpolate(
    spring({ frame, fps, config: { damping: 12, stiffness: 140 } }),
    [0, 1],
    [0.90, 1]
  );

  const cardEntrance = interpolate(
    spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 12, stiffness: 130 } }),
    [0, 1],
    [0.88, 1]
  );

  const pulse = Math.sin(frame * 0.2) * 0.05 + 1;
  const glowPulse = (Math.sin(frame * 0.16) + 1) * 0.5;

  // Counter ticking from 0 to 10,000
  const amountCounter = Math.round(
    interpolate(frame, [0, 45], [0, 10000], { extrapolateRight: "clamp" })
  );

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
        {/* Top Hero Container */}
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.96)",
            borderRadius: 24,
            border: "3px solid #10b981",
            boxShadow: `0 18px 48px rgba(0,0,0,0.85), 0 0 40px rgba(16, 185, 129, ${0.25 + glowPulse * 0.25})`,
            padding: "36px 32px",
            position: "relative",
            overflow: "hidden",
            transform: `scale(${cardEntrance})`,
          }}
        >
          {/* Top Multi-color Laser Line */}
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

          {/* Telemetry Header */}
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
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#10b981",
                  boxShadow: "0 0 12px #10b981",
                }}
              />
              [ LIVE IPO TELEMETRY // VALUE PROPOSITION ]
            </div>
            <div
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.15)",
                border: "1px solid #10b981",
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 900,
                color: "#10b981",
                letterSpacing: 1,
              }}
            >
              MAHARATNA PSU
            </div>
          </div>

          {/* Main Visual Content */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr",
              gap: 28,
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#94a3b8",
                  marginBottom: 8,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                TOTAL ISSUE SIZE (100% FRESH)
              </div>
              <div
                style={{
                  fontSize: 54,
                  fontWeight: 900,
                  color: "#ffffff",
                  letterSpacing: -1,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                }}
              >
                ₹{amountCounter.toLocaleString("en-IN")}{" "}
                <span style={{ fontSize: 32, color: "#10b981", fontWeight: 800 }}>
                  CRORE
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
                India's biggest green PSU listing backed by sovereign parent NTPC Limited!
              </div>
            </div>

            {/* Bespoke Clean Energy Vector Animation */}
            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.8)",
                borderRadius: 18,
                border: "2px solid rgba(16, 185, 129, 0.4)",
                padding: "20px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                position: "relative",
              }}
            >
              <svg width="84" height="84" viewBox="0 0 100 100" fill="none">
                {/* Sun with rotating rays */}
                <circle cx="50" cy="50" r="18" fill="#f59e0b" />
                <g style={{ transformOrigin: "50px 50px", transform: `rotate(${frame * 1.5}deg)` }}>
                  <line x1="50" y1="20" x2="50" y2="10" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="50" y1="80" x2="50" y2="90" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="20" y1="50" x2="10" y2="50" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="80" y1="50" x2="90" y2="50" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="28" y1="28" x2="20" y2="20" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="72" y1="72" x2="80" y2="80" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="28" y1="72" x2="20" y2="80" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="72" y1="28" x2="80" y2="20" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                </g>
                {/* Green Leaf / Energy Surge */}
                <path
                  d="M50 35 C65 35 75 48 70 65 C60 65 50 55 50 35 Z"
                  fill="#10b981"
                  opacity="0.85"
                />
              </svg>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#10b981",
                  letterSpacing: 1,
                }}
              >
                60 GW CLEAN GOAL
              </div>
              <div style={{ fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>
                Target Year: 2032
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Split Indicators */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(10, 18, 30, 0.94)",
              borderRadius: 16,
              border: "2px solid #06b6d4",
              padding: "18px 22px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
            }}
          >
            <div style={{ fontSize: 32 }}>⚡</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#06b6d4" }}>
                PARENT COMPANY
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#ffffff" }}>
                NTPC LIMITED
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(10, 18, 30, 0.94)",
              borderRadius: 16,
              border: "2px solid #f59e0b",
              padding: "18px 22px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
              transform: `scale(${pulse})`,
            }}
          >
            <div style={{ fontSize: 32 }}>⚠️</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>
                RETAIL QUESTION
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#ffffff" }}>
                GEM YA LIC TRAP?
              </div>
            </div>
          </div>
        </div>
      </div>
    </SceneLayout>
  );
};
