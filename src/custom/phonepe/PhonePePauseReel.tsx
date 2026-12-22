import React from "react";
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import wordsData from "../../../public/reels/phonepe-ipo-pause/words.json";
import { PhonePeWordCaptions, WordTimestamp } from "./PhonePeWordCaptions";

import { LilacPaperCanvas } from "./LilacPaperCanvas";
import { SoftPurpleOrbField } from "./SoftPurpleOrbField";
import { UpiGridPattern } from "./UpiGridPattern";
import { PastelMeshOverlay } from "./PastelMeshOverlay";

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

export const PhonePePauseReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const words = (wordsData as { words?: WordTimestamp[] }).words || (wordsData as WordTimestamp[]);
  const showDisclaimer = frame >= durationInFrames - Math.round(2.0 * fps);

  // Continuous slow camera drift (always moving)
  const camScale = 1 + interpolate(frame, [0, durationInFrames], [0, 0.05], { extrapolateRight: "clamp" });
  const idleFloat = Math.sin(frame * 0.14) * 10;

  // Word-synced counters & triggers
  const ofsCount = frame >= 283 ? Math.round(interpolate(frame, [283, 313], [0, 100], { extrapolateRight: "clamp" })) : 0;
  const walmartIn = frame >= 334 ? spring({ frame: frame - 334, fps, config: { damping: 12, stiffness: 180 } }) : 0;
  const msftIn = frame >= 352 ? spring({ frame: frame - 352, fps, config: { damping: 12, stiffness: 180 } }) : 0;
  const tigerIn = frame >= 373 ? spring({ frame: frame - 373, fps, config: { damping: 12, stiffness: 180 } }) : 0;

  return (
    <LilacPaperCanvas>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})` }}>
        <SoftPurpleOrbField />
        <UpiGridPattern />
        <PastelMeshOverlay />
      </div>

      <Audio src={staticFile("reels/phonepe-ipo-pause/voice.mp3")} />

      {/* Beat 1: Hook (0.0s - 7.5s) */}
      <Sequence from={0} durationInFrames={Math.round(7.5 * fps)}>
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#EDE9FE", border: "4px solid #6D28D9", borderRadius: 28, padding: "28px 36px", textAlign: "center", transform: `translateY(${idleFloat * 0.5}px)` }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#5B21B6" }}>
                UPI GIANT ALERT ⏸️
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", border: "5px solid #6D28D9", borderRadius: 36, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", boxShadow: "0 24px 60px rgba(109,40,217,0.14)", transform: `translateY(${idleFloat}px)` }}>
              {frame >= 28 && <div style={{ fontSize: 130, lineHeight: 1 }}>📱</div>}
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 112, color: "#0F172A", textAlign: "center", lineHeight: 1.02, marginTop: 20 }}>
                PHONEPE IPO
              </div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 84, color: "#E11D48", textAlign: "center", marginTop: 12 }}>
                KYUN ROK DIYA?
              </div>
            </div>
          }
          bottom={
            frame >= 97 ? (
              <div style={{ width: "100%", background: "#FFE4E6", border: "4px solid #E11D48", borderRadius: 24, padding: "20px 32px", textAlign: "center" }}>
                <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#9F1239" }}>
                  SEBI Approval Ke Baad Bhi!
                </div>
              </div>
            ) : null
          }
        />
      </Sequence>

      {/* Beat 2: 100% OFS (7.5s - 11.2s) */}
      <Sequence from={Math.round(7.5 * fps)} durationInFrames={Math.round(3.7 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#FFE4E6", border: "4px solid #E11D48", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#9F1239" }}>
                SACHAI SUNO: 100% OFS!
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", border: "5px solid #E11D48", borderRadius: 36, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", boxShadow: "0 24px 60px rgba(225,29,72,0.14)", transform: `translateY(${idleFloat}px)` }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 150, color: "#E11D48", lineHeight: 1 }}>
                {ofsCount}% OFS
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 56, color: "#0F172A", marginTop: 24, textAlign: "center" }}>
                0% Fresh Growth Capital
              </div>
              <div style={{ width: `${Math.max(10, ofsCount * 0.85)}%`, height: 36, background: "#E11D48", borderRadius: 999, marginTop: 36 }} />
            </div>
          }
          bottom={
            <div style={{ width: "100%", background: "#FFFFFF", border: "4px solid #CBD5E1", borderRadius: 24, padding: "20px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#334155" }}>
                Pure Investor Exit
              </div>
            </div>
          }
        />
      </Sequence>

      {/* Beat 3: Big Investors Exit — Staggered on Walmart / Microsoft / Tiger (11.2s - 18.0s) */}
      <Sequence from={Math.round(11.2 * fps)} durationInFrames={Math.round(6.8 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#E0F2FE", border: "4px solid #0284C7", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#075985" }}>
                BADE INVESTORS EXIT
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", gap: 24, justifyContent: "center" }}>
              {frame >= 334 && (
                <div style={{ width: "100%", background: "#FFFFFF", border: "4px solid #0284C7", borderRadius: 28, padding: "36px 40px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 58, color: "#0F172A", transform: `translateX(${interpolate(walmartIn, [0, 1], [-120, 0])}px)` }}>
                  🏢 WALMART — Stake Sale
                </div>
              )}
              {frame >= 352 && (
                <div style={{ width: "100%", background: "#FFFFFF", border: "4px solid #0284C7", borderRadius: 28, padding: "36px 40px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 58, color: "#0F172A", transform: `translateX(${interpolate(msftIn, [0, 1], [120, 0])}px)` }}>
                  🏢 MICROSOFT — Stake Sale
                </div>
              )}
              {frame >= 373 && (
                <div style={{ width: "100%", background: "#FFFFFF", border: "4px solid #0284C7", borderRadius: 28, padding: "36px 40px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 58, color: "#0F172A", transform: `translateY(${interpolate(tigerIn, [0, 1], [100, 0])}px)` }}>
                  🏢 TIGER GLOBAL — Exit
                </div>
              )}
            </div>
          }
          bottom={
            <div style={{ width: "100%", background: "#EDE9FE", border: "4px solid #6D28D9", borderRadius: 24, padding: "20px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#5B21B6" }}>
                Apna Stake Bech Rahe Hain
              </div>
            </div>
          }
        />
      </Sequence>

      {/* Beat 4: Volatility & Pause (18.0s - 28.5s) */}
      <Sequence from={Math.round(18.0 * fps)} durationInFrames={Math.round(10.5 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#FEF3C7", border: "4px solid #D97706", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#92400E" }}>
                MARKET VOLATILITY
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", border: "5px solid #D97706", borderRadius: 36, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", boxShadow: "0 24px 60px rgba(217,119,6,0.14)", transform: `translateY(${idleFloat}px)` }}>
              <div style={{ fontSize: 130, lineHeight: 1 }}>⏸️</div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 110, color: "#0F172A", textAlign: "center", marginTop: 20 }}>
                LAUNCH PAUSED
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 54, color: "#D97706", textAlign: "center", marginTop: 16 }}>
                Taaki Sahi Valuation Mil Sake
              </div>
            </div>
          }
          bottom={
            <div style={{ width: "100%", background: "#DCFCE7", border: "4px solid #16A34A", borderRadius: 24, padding: "20px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 52, color: "#166534" }}>
                Timing &gt; Hype!
              </div>
            </div>
          }
        />
      </Sequence>

      {/* Beat 5: CTA (28.5s - 33.51s) */}
      <Sequence from={Math.round(28.5 * fps)} durationInFrames={durationInFrames - Math.round(28.5 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ZoneLayout
          top={
            <div style={{ width: "100%", background: "#EDE9FE", border: "4px solid #6D28D9", borderRadius: 28, padding: "28px 36px", textAlign: "center" }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 56, color: "#5B21B6" }}>
                HAR IPO MEIN JALDI NAHI!
              </div>
            </div>
          }
          hero={
            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", border: "5px solid #6D28D9", borderRadius: 36, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", boxShadow: "0 24px 60px rgba(109,40,217,0.14)", transform: `translateY(${idleFloat}px)` }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 82, color: "#0F172A", textAlign: "center", lineHeight: 1.1 }}>
                Apne FinTech Dost Ko Share Karo!
              </div>
              <div style={{ marginTop: 48, background: "#6D28D9", color: "#FFFFFF", borderRadius: 999, padding: "26px 56px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 54 }}>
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

      <PhonePeWordCaptions words={words} />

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
            border: "3px solid #DDD6FE",
            padding: "12px 20px",
            borderRadius: 16,
            zIndex: 60,
          }}
        >
          Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
        </div>
      )}
    </LilacPaperCanvas>
  );
};
