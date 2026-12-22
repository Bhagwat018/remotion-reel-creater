import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneLayout } from "../../components/SceneLayout";

export interface NtpcOutroCtaSceneProps {
  id?: string;
  leadIn?: string;
  headline?: string;
  sub?: string;
  brollVideo?: string;
  durationInFrames: number;
}

export const NtpcOutroCtaScene: React.FC<NtpcOutroCtaSceneProps> = ({
  id,
  leadIn = "🎯 ACTIONABLE PLAYBOOK // FINAL VERDICT",
  headline = "FINAL VERDICT! *LONG TERM COMPOUNDER YA STRICT AVOID?*",
  sub = "Strict Avoid for Listing Gain • Solid for 3-5 Years",
  brollVideo = "broll/trading_floor_screens.mp4",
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

  // Animated voting bars for community poll
  const yesProgress = interpolate(frame, [0, 40], [0, 68], {
    extrapolateRight: "clamp",
  });
  const noProgress = interpolate(frame, [0, 40], [0, 32], {
    extrapolateRight: "clamp",
  });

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
          gap: 20,
          transform: `scale(${entrance})`,
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
        }}
      >
        {/* Dual Strategy Verdict Split */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <div
            style={{
              backgroundColor: "rgba(10, 18, 30, 0.96)",
              borderRadius: 18,
              border: "3px solid #ef4444",
              padding: "22px 20px",
              boxShadow: "0 10px 28px rgba(0,0,0,0.7)",
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 800, color: "#ef4444" }}>
              1-DAY LISTING GAIN
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#ffffff", marginTop: 4 }}>
              STRICT AVOID 🛑
            </div>
            <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 6, fontWeight: 600 }}>
              Thin ₹3 GMP • Capital lockup risk!
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(10, 18, 30, 0.96)",
              borderRadius: 18,
              border: "3px solid #10b981",
              padding: "22px 20px",
              boxShadow: `0 10px 28px rgba(0,0,0,0.7), 0 0 30px rgba(16, 185, 129, ${0.2 + glowPulse * 0.2})`,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 800, color: "#10b981" }}>
              3-5 YEARS HORIZON
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#ffffff", marginTop: 4 }}>
              GREEN COMPOUNDER 💎
            </div>
            <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 6, fontWeight: 600 }}>
              Sovereign 60 GW mega PSU clean play!
            </div>
          </div>
        </div>

        {/* Interactive Community Poll Ticker */}
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.96)",
            borderRadius: 20,
            border: "2px solid #f59e0b",
            padding: "20px 24px",
            boxShadow: "0 12px 36px rgba(0,0,0,0.7)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800, color: "#f59e0b", letterSpacing: 1 }}>
              📊 COMMUNITY POLL // AUDIENCE SENTIMENT
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#94a3b8" }}>
              VOTE IN COMMENTS 👇
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 16, fontWeight: 800 }}>
                <span style={{ color: "#ffffff" }}>👍 APPLY (Long-Term Clean Play)</span>
                <span style={{ color: "#10b981" }}>{Math.round(yesProgress)}%</span>
              </div>
              <div style={{ width: "100%", height: 12, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 6, overflow: "hidden" }}>
                <div style={{ width: `${yesProgress}%`, height: "100%", backgroundColor: "#10b981", borderRadius: 6 }} />
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 16, fontWeight: 800 }}>
                <span style={{ color: "#ffffff" }}>🛡️ AVOID (Capital Safe)</span>
                <span style={{ color: "#ef4444" }}>{Math.round(noProgress)}%</span>
              </div>
              <div style={{ width: "100%", height: 12, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 6, overflow: "hidden" }}>
                <div style={{ width: `${noProgress}%`, height: "100%", backgroundColor: "#ef4444", borderRadius: 6 }} />
              </div>
            </div>
          </div>
        </div>

        {/* High-Tech Cyber Follow HUD */}
        <div
          style={{
            backgroundColor: "rgba(10, 18, 30, 0.96)",
            borderRadius: 18,
            border: "2px solid #06b6d4",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: `0 8px 30px rgba(0,0,0,0.8), 0 0 30px rgba(6, 182, 212, ${0.2 + glowPulse * 0.2})`,
            transform: `scale(${pulse})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #10b981, #06b6d4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                boxShadow: "0 0 16px #06b6d4",
              }}
            >
              🚀
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#06b6d4", letterSpacing: 1 }}>
                DAILY UNBIASED MARKET REALITY
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#ffffff" }}>
                FOLLOW @techwith.genz
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#10b981",
              color: "#0f172a",
              fontWeight: 900,
              fontSize: 18,
              padding: "10px 22px",
              borderRadius: 12,
              letterSpacing: 1,
            }}
          >
            FOLLOW
          </div>
        </div>
      </div>
    </SceneLayout>
  );
};
