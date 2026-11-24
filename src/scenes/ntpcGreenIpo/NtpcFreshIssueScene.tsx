import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneLayout } from "../../components/SceneLayout";

export interface NtpcFreshIssueSceneProps {
  id?: string;
  leadIn?: string;
  headline?: string;
  sub?: string;
  brollVideo?: string;
  durationInFrames: number;
}

export const NtpcFreshIssueScene: React.FC<NtpcFreshIssueSceneProps> = ({
  id,
  leadIn = "🛡️ 100% PURE FRESH ISSUE // ZERO OFS",
  headline = "100% FRESH ISSUE! *₹7,500 CR KARZA KHATAM HOGA*",
  sub = "Zero Promoter Selling + De-leveraged Balance Sheet",
  brollVideo = "broll/gold_bank_vault_door_tijori.mp4",
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = interpolate(
    spring({ frame, fps, config: { damping: 12, stiffness: 130 } }),
    [0, 1],
    [0.90, 1]
  );

  const debtRepaid = Math.round(
    interpolate(frame, [0, 45], [0, 7500], { extrapolateRight: "clamp" })
  );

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
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.96)",
            borderRadius: 24,
            border: "3px solid #10b981",
            boxShadow: `0 18px 48px rgba(0,0,0,0.85), 0 0 40px rgba(16, 185, 129, ${0.25 + glowPulse * 0.25})`,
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
              background: "linear-gradient(90deg, #10b981, #06b6d4, #f59e0b)",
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
                color: "#10b981",
                letterSpacing: 2,
              }}
            >
              💰 [ CAPITAL WATERFALL ALLOCATION ]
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
              }}
            >
              100% FRESH ISSUE
            </div>
          </div>

          {/* Dual Allocation Nodes */}
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 24 }}>
            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.8)",
                borderRadius: 18,
                border: "2px solid rgba(16, 185, 129, 0.5)",
                padding: "24px 22px",
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 800, color: "#10b981" }}>
                NODE 1: DEBT REPAYMENT
              </div>
              <div
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#ffffff",
                  marginTop: 6,
                }}
              >
                ₹{debtRepaid.toLocaleString("en-IN")}{" "}
                <span style={{ fontSize: 26, color: "#10b981" }}>CR</span>
              </div>
              <div
                style={{
                  fontSize: 15,
                  color: "#cbd5e1",
                  marginTop: 8,
                  fontWeight: 600,
                }}
              >
                Paid to parent NTPC ➔ Balance sheet becomes virtually debt-free!
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.8)",
                borderRadius: 18,
                border: "2px solid rgba(6, 182, 212, 0.5)",
                padding: "24px 22px",
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 800, color: "#06b6d4" }}>
                NODE 2: CLEAN CAPEX
              </div>
              <div
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#ffffff",
                  marginTop: 6,
                }}
              >
                ₹2,500 <span style={{ fontSize: 26, color: "#06b6d4" }}>CR</span>
              </div>
              <div
                style={{
                  fontSize: 15,
                  color: "#cbd5e1",
                  marginTop: 8,
                  fontWeight: 600,
                }}
              >
                Direct investment in high-yield Solar & Wind installations.
              </div>
            </div>
          </div>
        </div>

        {/* Big Zero OFS Verification Pill */}
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.94)",
            borderRadius: 16,
            border: "2px solid #10b981",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 32 }}>🛡️</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }}>
                PROMOTER COMMITMENT
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#ffffff" }}>
                ZERO SHARES SOLD BY NTPC
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: "rgba(16, 185, 129, 0.2)",
              color: "#10b981",
              fontWeight: 900,
              fontSize: 18,
              padding: "8px 16px",
              borderRadius: 8,
            }}
          >
            VERIFIED
          </div>
        </div>
      </div>
    </SceneLayout>
  );
};
