import React from "react";
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import wordsData from "../../../public/reels/zepto-vs-boat-ipo-delay/words.json";
import { ZeptoBoatWordCaptions, WordTimestamp } from "./ZeptoBoatWordCaptions";

const ZoneLayout: React.FC<{
  top: React.ReactNode;
  hero: React.ReactNode;
  bottom: React.ReactNode;
}> = ({ top, hero, bottom }) => (
  <div
    style={{
      position: "absolute",
      top: 100,
      left: 40,
      right: 40,
      bottom: 200,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      gap: 24,
    }}
  >
    <div style={{ height: 360, width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {top}
    </div>
    <div style={{ height: 760, width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {hero}
    </div>
    <div style={{ height: 420, width: "100%", display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
      {bottom}
    </div>
  </div>
);

export const ZeptoBoatReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const words = Array.isArray(wordsData) ? (wordsData as WordTimestamp[]) : ((wordsData as { words?: WordTimestamp[] }).words || []);
  const showDisclaimer = frame >= durationInFrames - Math.round(2.0 * fps);

  const camScale = 1 + interpolate(frame, [0, durationInFrames], [0, 0.05], { extrapolateRight: "clamp" });
  const idleFloat = Math.sin(frame * 0.14) * 10;

  const zeptoIn = frame >= 1 ? spring({ frame: frame - 1, fps, config: { damping: 12, stiffness: 180 } }) : 0;
  const boatIn = frame >= 19 ? spring({ frame: frame - 19, fps, config: { damping: 12, stiffness: 180 } }) : 0;
  const zeptoCr = frame >= 265 ? Math.round(interpolate(frame, [265, 295], [0, 8010], { extrapolateRight: "clamp" })) : 0;

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        background: "linear-gradient(160deg, #FFF8F3 0%, #FDF2F8 55%, #EFF6FF 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Pastel Blobs + Dot Grid */}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})`, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: 120, left: -80, width: 380, height: 380, borderRadius: "50%", background: "#FBCFE8", filter: "blur(70px)", opacity: 0.5 }} />
        <div style={{ position: "absolute", bottom: 260, right: -60, width: 340, height: 340, borderRadius: "50%", background: "#BFDBFE", filter: "blur(70px)", opacity: 0.5 }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#CBD5E1 1.5px, transparent 1.5px)", backgroundSize: "36px 36px", opacity: 0.45 }} />
      </div>

      <Audio src={staticFile("reels/zepto-vs-boat-ipo-delay/voice.mp3")} />

      {/* Beat 1: Hook (0.0s - 8.8s) */}
      <Sequence from={0} durationInFrames={Math.round(8.8 * fps)}>
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#FCE7F3", border: "4px solid #DB2777", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 58, color: "#9D174D" }}>
                ZEPTO vs boAt ⚡🎧
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", gap: 28, justifyContent: "center" }}>
              {frame >= 1 && (
                <div style={{ width: "100%", background: "#FFFFFF", border: "5px solid #DB2777", borderRadius: 32, padding: "44px 40px", transform: `translateX(${interpolate(zeptoIn, [0, 1], [-120, 0])}px)`, boxShadow: "0 20px 50px rgba(219,39,119,0.12)" }}>
                  <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 78, color: "#DB2777" }}>⚡ ZEPTO</div>
                  <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 48, color: "#0F172A", marginTop: 8 }}>Quick Commerce Giant</div>
                </div>
              )}
              {frame >= 19 && (
                <div style={{ width: "100%", background: "#FFFFFF", border: "5px solid #2563EB", borderRadius: 32, padding: "44px 40px", transform: `translateX(${interpolate(boatIn, [0, 1], [120, 0])}px)`, boxShadow: "0 20px 50px rgba(37,99,235,0.12)" }}>
                  <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 78, color: "#2563EB" }}>🎧 boAt</div>
                  <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 48, color: "#0F172A", marginTop: 8 }}>Consumer Audio Leader</div>
                </div>
              )}
            </div>
          }
          bottom={
            <div style={{ width: "100%", background: "#FEF3C7", border: "4px solid #D97706", borderRadius: 24, padding: "20px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#92400E" }}>
                Dono Ne Launch Kyun Taal Diya?
              </div>
            </div>
          }
        />
      </Sequence>

      {/* Beat 2: Zepto ₹8,010 Cr -> 2027 (8.8s - 18.7s) */}
      <Sequence from={Math.round(8.8 * fps)} durationInFrames={Math.round(9.9 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#FCE7F3", border: "4px solid #DB2777", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#9D174D" }}>
                ZEPTO: SEBI APPROVED ✓
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", border: "5px solid #DB2777", borderRadius: 36, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", boxShadow: "0 24px 60px rgba(219,39,119,0.14)", transform: `translateY(${idleFloat}px)` }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 132, color: "#DB2777", lineHeight: 1 }}>
                ₹{zeptoCr.toLocaleString("en-IN")} CR
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#0F172A", marginTop: 20 }}>
                Fresh Issue Approved
              </div>
              {frame >= 496 && (
                <div style={{ marginTop: 32, background: "#DCFCE7", border: "4px solid #059669", borderRadius: 20, padding: "18px 36px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 64, color: "#065F46" }}>
                  DEBUT ➔ 2027
                </div>
              )}
            </div>
          }
          bottom={
            <div style={{ width: "100%", background: "#FFFFFF", border: "4px solid #CBD5E1", borderRadius: 24, padding: "20px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 50, color: "#334155" }}>
                Private Pre-IPO Funding Raised
              </div>
            </div>
          }
        />
      </Sequence>

      {/* Beat 3: boAt Hold (18.7s - 28.5s) */}
      <Sequence from={Math.round(18.7 * fps)} durationInFrames={Math.round(9.8 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#DBEAFE", border: "4px solid #2563EB", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#1E40AF" }}>
                boAt VALUATION HOLD
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", border: "5px solid #2563EB", borderRadius: 36, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", boxShadow: "0 24px 60px rgba(37,99,235,0.14)", transform: `translateY(${idleFloat}px)` }}>
              <div style={{ fontSize: 130, lineHeight: 1 }}>⏸️</div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 108, color: "#0F172A", textAlign: "center", marginTop: 20 }}>
                IPO ON HOLD
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#2563EB", textAlign: "center", marginTop: 16 }}>
                Sahi Valuation Ka Wait
              </div>
            </div>
          }
          bottom={
            <div style={{ width: "100%", background: "#DCFCE7", border: "4px solid #059669", borderRadius: 24, padding: "20px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#065F46" }}>
                No Rush For Big Startups!
              </div>
            </div>
          }
        />
      </Sequence>

      {/* Beat 4: CTA (28.5s - 32.55s) */}
      <Sequence from={Math.round(28.5 * fps)} durationInFrames={durationInFrames - Math.round(28.5 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#FCE7F3", border: "4px solid #DB2777", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#9D174D" }}>
                ZEPTO YA boAt?
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", border: "5px solid #DB2777", borderRadius: 36, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", boxShadow: "0 24px 60px rgba(219,39,119,0.14)", transform: `translateY(${idleFloat}px)` }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 82, color: "#0F172A", textAlign: "center", lineHeight: 1.1 }}>
                Yeh Reel Save Karo!
              </div>
              <div style={{ marginTop: 48, background: "#DB2777", color: "#FFFFFF", borderRadius: 999, padding: "26px 56px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 54 }}>
                Follow Tech With GenZ
              </div>
            </div>
          }
          bottom={
            <div style={{ width: "100%", textAlign: "center", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 32, color: "#64748B" }}>
              Source: SEBI / DRHP, Dec 2026
            </div>
          }
        />
      </Sequence>

      <ZeptoBoatWordCaptions words={words} />

      {showDisclaimer && (
        <div
          style={{
            position: "absolute",
            bottom: 110,
            left: 40,
            right: 40,
            textAlign: "center",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 36,
            fontWeight: 800,
            color: "#334155",
            background: "rgba(255, 255, 255, 0.96)",
            border: "3px solid #FBCFE8",
            padding: "12px 20px",
            borderRadius: 16,
            zIndex: 60,
          }}
        >
          Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
        </div>
      )}
    </div>
  );
};
