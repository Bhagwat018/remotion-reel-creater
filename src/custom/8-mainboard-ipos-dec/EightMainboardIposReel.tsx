import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import timelineData from "../../../reel-work/8-mainboard-ipos-dec/timeline.json";

const { fontFamily: headingFont } = loadOutfit("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadManrope("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const PALETTE = {
  base: "#FAF8F5",
  surface: "#FFFFFF",
  ink: "#111827",
  muted: "#4B5563",
  blue: "#2563EB",
  orange: "#F97316",
  green: "#10B981",
  border: "#E5E7EB",
};

const SHOTS = [
  { id: 1, start: 0, end: 84 },
  { id: 2, start: 84, end: 171 },
  { id: 3, start: 171, end: 264 },
  { id: 4, start: 264, end: 354 },
  { id: 5, start: 354, end: 450 },
  { id: 6, start: 450, end: 546 },
  { id: 7, start: 546, end: 645 },
  { id: 8, start: 645, end: 744 },
  { id: 9, start: 744, end: 840 },
  { id: 10, start: 840, end: 936 },
  { id: 11, start: 936, end: 1035 },
  { id: 12, start: 1035, end: 1177 },
];

const WarmPaperBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame * 0.02) * 28;
  const driftY = Math.cos(frame * 0.015) * 24;
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.base, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 120 + driftY,
          left: -120 + driftX,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, rgba(37,99,235,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 240 - driftY,
          right: -100 - driftX,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, rgba(249,115,22,0) 70%)",
        }}
      />
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, opacity: 0.22 }}
      >
        <defs>
          <pattern id="dotGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="2" fill="#9CA3AF" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#dotGrid)" />
      </svg>
    </AbsoluteFill>
  );
};

const VoiceWaveformStrip: React.FC<{ audioSrc: string }> = ({ audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);
  if (!audioData) return null;
  const waveform = visualizeAudioWaveform({
    fps,
    frame,
    audioData,
    numberOfSamples: 24,
    windowInSeconds: 0.1,
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 306,
        right: 48,
        display: "flex",
        alignItems: "center",
        gap: 4,
        height: 28,
        padding: "0 12px",
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.85)",
        border: `1px solid ${PALETTE.border}`,
      }}
    >
      {waveform.slice(0, 12).map((v, i) => (
        <div
          key={i}
          style={{
            width: 4,
            height: Math.max(6, Math.min(22, Math.abs(v) * 60 + 6)),
            borderRadius: 2,
            backgroundColor: i % 2 === 0 ? PALETTE.blue : PALETTE.orange,
          }}
        />
      ))}
    </div>
  );
};

const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = timelineData.findIndex(
    (w) => frame >= w.startFrame && frame <= w.endFrame
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : timelineData.findIndex((w) => w.startFrame > frame) - 1;
  if (currentIdx < 0) return null;
  const windowStart = Math.max(0, Math.floor(currentIdx / 4) * 4);
  const chunk = timelineData.slice(windowStart, windowStart + 4);

  return (
    <div
      style={{
        position: "absolute",
        top: 1440,
        left: 48,
        right: 48,
        height: 150,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 14,
        flexWrap: "wrap",
      }}
    >
      {chunk.map((w) => {
        const isActive = frame >= w.startFrame && frame <= w.endFrame;
        return (
          <span
            key={w.index}
            style={{
              fontFamily: bodyFont,
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.15,
              color: isActive ? "#FFFFFF" : PALETTE.ink,
              backgroundColor: isActive ? PALETTE.blue : "rgba(255,255,255,0.92)",
              padding: "6px 16px",
              borderRadius: 14,
              border: `2px solid ${isActive ? PALETTE.blue : PALETTE.border}`,
              transform: isActive ? "scale(1.08)" : "scale(1)",
              boxShadow: "0 6px 18px rgba(17,24,39,0.08)",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

const EntityCard: React.FC<{
  title: string;
  subtitle: string;
  stat: string;
  accent: string;
  delay?: number;
  icon: React.ReactNode;
}> = ({ title, subtitle, stat, accent, delay = 0, icon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 13, stiffness: 150 } });
  const floatY = Math.sin((frame + delay * 5) * 0.08) * 6;
  return (
    <div
      style={{
        backgroundColor: PALETTE.surface,
        borderRadius: 28,
        padding: 40,
        border: `3px solid ${accent}`,
        boxShadow: "0 18px 40px rgba(17,24,39,0.08)",
        transform: `scale(${enter}) translateY(${floatY}px)`,
        opacity: enter,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 20,
            backgroundColor: `${accent}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </div>
        <span
          style={{
            fontFamily: bodyFont,
            fontSize: 28,
            fontWeight: 700,
            color: accent,
            backgroundColor: `${accent}15`,
            padding: "8px 18px",
            borderRadius: 999,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {stat}
        </span>
      </div>
      <div style={{ fontFamily: headingFont, fontSize: 44, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
        {title}
      </div>
      <div style={{ fontFamily: bodyFont, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
        {subtitle}
      </div>
    </div>
  );
};

export const EightMainboardIposReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioSrc = staticFile("reels/8-mainboard-ipos-dec/voice.mp3");

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.base }}>
      <Audio src={audioSrc} />
      <WarmPaperBackdrop />
      <VoiceWaveformStrip audioSrc={audioSrc} />

      {/* Progress Bar at y=304 */}
      <div
        style={{
          position: "absolute",
          top: 312,
          left: 48,
          width: 720,
          height: 10,
          borderRadius: 999,
          backgroundColor: "#E5E7EB",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(frame / 1177) * 100}%`,
            height: "100%",
            backgroundColor: PALETTE.blue,
          }}
        />
      </div>

      {/* SHOT 1: 0-84 */}
      <Sequence from={0} durationInFrames={84}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", justifyContent: "space-between" }}>
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: PALETTE.orange,
              color: "#FFF",
              fontFamily: bodyFont,
              fontSize: 28,
              fontWeight: 700,
              padding: "10px 24px",
              borderRadius: 999,
            }}
          >
            MAINBOARD IPO RUSH
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <div
              style={{
                fontFamily: headingFont,
                fontSize: 96,
                fontWeight: 800,
                color: PALETTE.blue,
                fontVariantNumeric: "tabular-nums",
                transform: `scale(${spring({ frame, fps, config: { damping: 10, stiffness: 160 } })})`,
              }}
            >
              8
            </div>
            <div style={{ fontFamily: headingFont, fontSize: 64, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
              Bade IPOs Ek Saath?
            </div>
          </div>
          <div
            style={{
              backgroundColor: PALETTE.surface,
              borderRadius: 28,
              padding: 40,
              border: `3px solid ${PALETTE.blue}`,
              fontFamily: bodyFont,
              fontSize: 32,
              fontWeight: 700,
              color: PALETTE.ink,
            }}
          >
            7 se 11 December • Market mein zabardast bheed
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 2: 84-171 */}
      <Sequence from={84} durationInFrames={87}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", gap: 28 }}>
          <div style={{ fontFamily: headingFont, fontSize: 58, fontWeight: 800, color: PALETTE.ink }}>
            7 – 11 December Calendar
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
            {["7 Dec", "8 Dec", "9 Dec", "10 Dec", "11 Dec"].map((d, i) => (
              <div
                key={d}
                style={{
                  flex: "1 1 28%",
                  backgroundColor: i === 4 ? PALETTE.orange : PALETTE.surface,
                  color: i === 4 ? "#FFF" : PALETTE.ink,
                  borderRadius: 24,
                  padding: 36,
                  border: `3px solid ${i === 4 ? PALETTE.orange : PALETTE.blue}`,
                  fontFamily: headingFont,
                  fontSize: 40,
                  fontWeight: 800,
                  textAlign: "center",
                }}
              >
                {d}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 3: 171-264 */}
      <Sequence from={171} durationInFrames={93}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", gap: 28 }}>
          <EntityCard
            title="Gujarat Victory Forging"
            subtitle="Copper & Metal Products • 7–9 Dec"
            stat="₹281.20 Cr"
            accent={PALETTE.blue}
            delay={4}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.blue} strokeWidth="2.5"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>}
          />
          <EntityCard
            title="Milestone Gears"
            subtitle="Precision Gears & EVs • 8–10 Dec"
            stat="₹975 Cr"
            accent={PALETTE.orange}
            delay={36}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.orange} strokeWidth="2.5"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 4: 264-354 */}
      <Sequence from={264} durationInFrames={90}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", gap: 28 }}>
          <EntityCard
            title="Mehta Hitech Industries"
            subtitle="CNC & Laser Machinery • 8–10 Dec"
            stat="₹153.50 Cr"
            accent={PALETTE.green}
            delay={4}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.green} strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>}
          />
          <EntityCard
            title="Veritas Finance"
            subtitle="NBFC Lending • 9–11 Dec"
            stat="₹1,183.57 Cr"
            accent={PALETTE.blue}
            delay={34}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.blue} strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 5: 354-450 */}
      <Sequence from={354} durationInFrames={96}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", gap: 28 }}>
          <EntityCard
            title="InCred Holdings"
            subtitle="KKR-Backed Finance • 9–11 Dec"
            stat="₹1,494.05 Cr"
            accent={PALETTE.orange}
            delay={2}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.orange} strokeWidth="2.5"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>}
          />
          <EntityCard
            title="Fibe (Social Worth)"
            subtitle="Digital Loan Platform • 10–14 Dec"
            stat="₹1,418.39 Cr"
            accent={PALETTE.blue}
            delay={28}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.blue} strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 6: 450-546 */}
      <Sequence from={450} durationInFrames={96}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", gap: 28 }}>
          <EntityCard
            title="Lalbaba Engineering"
            subtitle="Steel Tubes & Engineering • 10–14 Dec"
            stat="₹967 Cr"
            accent={PALETTE.green}
            delay={2}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.green} strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></svg>}
          />
          <EntityCard
            title="Oravel Stays (OYO)"
            subtitle="Sabse Bada Naam • 11–15 Dec"
            stat="SPOTLIGHT"
            accent={PALETTE.orange}
            delay={40}
            icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={PALETTE.orange} strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 7: 546-645 */}
      <Sequence from={546} durationInFrames={99}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", justifyContent: "center", gap: 32 }}>
          <div style={{ fontFamily: headingFont, fontSize: 56, fontWeight: 800, color: PALETTE.ink }}>
            OYO Akela Juta Raha Hai
          </div>
          <div
            style={{
              backgroundColor: PALETTE.surface,
              borderRadius: 32,
              padding: 44,
              border: `4px solid ${PALETTE.orange}`,
              fontFamily: headingFont,
              fontSize: 88,
              fontWeight: 800,
              color: PALETTE.orange,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            ₹{Math.round(interpolate(frame - 546, [10, 65], [0, 3350], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })).toLocaleString("en-IN")} Cr
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 8: 645-744 (AHA PEAK) */}
      <Sequence from={645} durationInFrames={99}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", justifyContent: "center", gap: 32 }}>
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: PALETTE.green,
              color: "#FFF",
              fontFamily: bodyFont,
              fontSize: 28,
              fontWeight: 700,
              padding: "10px 24px",
              borderRadius: 999,
            }}
          >
            OYO PRICE BAND
          </div>
          <div
            style={{
              backgroundColor: PALETTE.surface,
              borderRadius: 32,
              padding: 48,
              border: `4px solid ${PALETTE.green}`,
              fontFamily: headingFont,
              fontSize: 92,
              fontWeight: 800,
              color: PALETTE.ink,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            ₹12 – ₹13
          </div>
          <div style={{ fontFamily: bodyFont, fontSize: 32, fontWeight: 600, color: PALETTE.muted }}>
            Sirf 12 se 13 rupaye per share
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 9: 744-840 */}
      <Sequence from={744} durationInFrames={96}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", justifyContent: "center", gap: 32 }}>
          <div style={{ fontFamily: headingFont, fontSize: 60, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
            Chhoti Keemat, Badi Company
          </div>
          <div
            style={{
              backgroundColor: PALETTE.surface,
              borderRadius: 28,
              padding: 40,
              border: `3px solid ${PALETTE.blue}`,
              fontFamily: bodyFont,
              fontSize: 32,
              fontWeight: 700,
              color: PALETTE.blue,
            }}
          >
            ₹12–13 Price Band • ₹3,350 Cr Issue Size
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 10: 840-936 */}
      <Sequence from={840} durationInFrames={96}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", justifyContent: "center", gap: 32 }}>
          <div
            style={{
              backgroundColor: PALETTE.surface,
              borderRadius: 32,
              padding: 44,
              border: `3px solid ${PALETTE.orange}`,
              fontFamily: headingFont,
              fontSize: 56,
              fontWeight: 800,
              color: PALETTE.ink,
              lineHeight: 1.2,
            }}
          >
            Us Dost Ko Bhejo Jo Naye Shares Dekhta Rehta Hai
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 11: 936-1035 */}
      <Sequence from={936} durationInFrames={99}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", justifyContent: "center", gap: 28 }}>
          <div
            style={{
              backgroundColor: "#FEF3C7",
              borderRadius: 28,
              padding: 40,
              border: "3px solid #F59E0B",
              fontFamily: headingFont,
              fontSize: 48,
              fontWeight: 800,
              color: PALETTE.ink,
              lineHeight: 1.25,
            }}
          >
            Ye Sirf Jankari Ke Liye Hai
          </div>
          <div style={{ fontFamily: bodyFont, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
            Koi kharidne ya bechne ki salah nahi hai.
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 12: 1035-1177 */}
      <Sequence from={1035} durationInFrames={142}>
        <AbsoluteFill style={{ padding: "350px 48px 240px 48px", justifyContent: "center", gap: 32 }}>
          <div style={{ fontFamily: headingFont, fontSize: 60, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
            Aapka Favourite Naam Kaunsa Hai?
          </div>
          <div
            style={{
              backgroundColor: PALETTE.blue,
              color: "#FFFFFF",
              borderRadius: 28,
              padding: "32px 40px",
              fontFamily: headingFont,
              fontSize: 44,
              fontWeight: 800,
              textAlign: "center",
            }}
          >
            Comment & Follow @techwith.genz
          </div>
        </AbsoluteFill>
      </Sequence>

      <KineticCaptions />
    </AbsoluteFill>
  );
};
