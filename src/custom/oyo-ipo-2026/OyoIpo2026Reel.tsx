import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import * as Comps from "./components";
import shotsData from "../../../reel-work/oyo-ipo-2026/shots.json";
import timelineData from "../../../reel-work/oyo-ipo-2026/timeline.json";

const { fontFamily: outfitFont } = loadOutfit("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});
const { fontFamily: manropeFont } = loadManrope("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

const PALETTES = [
  { bg: "#F6F4EF", accent: "#E11D48", sub: "#0D9488" },
  { bg: "#EEF2F6", accent: "#0D9488", sub: "#D97706" },
  { bg: "#FAF5EE", accent: "#D97706", sub: "#E11D48" },
];

const COMP_LIST = Object.values(Comps).filter(
  (c): c is React.FC<any> => typeof c === "function"
);

export const OyoIpo2026Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const currentShot =
    shotsData.find((s) => frame >= s.startFrame && frame <= s.endFrame) ||
    shotsData[shotsData.length - 1];

  const shotIndex = Math.max(0, shotsData.indexOf(currentShot));
  const palette = PALETTES[shotIndex % PALETTES.length];
  const relFrame = frame - currentShot.startFrame;
  const shotDur = Math.max(1, currentShot.endFrame - currentShot.startFrame);
  const camScale = interpolate(relFrame, [0, shotDur], [1.0, 1.04], {
    extrapolateRight: "clamp",
  });

  const PrimaryComp = COMP_LIST[shotIndex % COMP_LIST.length];
  const SecondaryComp = COMP_LIST[(shotIndex + 27) % COMP_LIST.length];

  // Active word & nearby 4-word window for captions
  const activeIdx = timelineData.findIndex(
    (w) => frame >= w.startFrame && frame <= w.endFrame
  );
  const safeIdx = activeIdx >= 0 ? activeIdx : timelineData.length - 1;
  const winStart = Math.max(0, safeIdx - 2);
  const captionWords = timelineData.slice(winStart, winStart + 5);

  const isDisclaimerWindow = frame >= durationInFrames - 60;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        fontFamily: manropeFont,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("reels/oyo-ipo-2026/voice.mp3")} />

      {/* Subtle moving background grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.08) 2px, transparent 2px)",
          backgroundSize: "44px 44px",
          transform: `scale(${camScale}) translateY(${(frame * 0.6) % 44}px)`,
        }}
      />

      {/* Safe Area Content (y >= 300px) */}
      <AbsoluteFill style={{ transform: `scale(${camScale})` }}>
        {/* Headline Zone (y: 310 - 520) */}
        <div
          style={{
            position: "absolute",
            top: 310,
            left: 56,
            right: 56,
            padding: 36,
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            border: `3px solid ${palette.accent}`,
            boxShadow: "0 16px 40px rgba(15,23,42,0.08)",
          }}
        >
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: palette.accent,
              letterSpacing: "0.02em",
              marginBottom: 10,
            }}
          >
            OYO IPO 2026 • FACT CHECK #{currentShot.id}
          </div>
          <div
            style={{
              fontFamily: outfitFont,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#0F172A",
            }}
          >
            {currentShot.text}
          </div>
        </div>

        {/* Middle Hero & Supporting Components (y >= 620) */}
        <PrimaryComp
          triggerFrame={currentShot.startFrame}
          title={currentShot.text.split(" ").slice(0, 3).join(" ")}
          value={
            currentShot.text.match(/\d+[.,]?\d*/)?.[0] || `BEAT ${currentShot.id}`
          }
          accent={palette.accent}
          x={56}
          y={660}
          width={968}
          height={280}
        />

        <SecondaryComp
          triggerFrame={currentShot.startFrame + 6}
          title="VERIFIED DATA"
          value="DRHP / SEBI"
          accent={palette.sub}
          x={56}
          y={990}
          width={968}
          height={220}
        />
      </AbsoluteFill>

      {/* Caption Zone (y: 1420 - 1600) */}
      {!isDisclaimerWindow ? (
        <div
          style={{
            position: "absolute",
            top: 1430,
            left: 48,
            right: 48,
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 14,
          }}
        >
          {captionWords.map((w) => {
            const isActive = w.index === safeIdx;
            return (
              <span
                key={w.index}
                style={{
                  fontSize: 48,
                  fontWeight: 700,
                  padding: "8px 18px",
                  borderRadius: 14,
                  backgroundColor: isActive ? palette.accent : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "#0F172A",
                  transform: isActive ? "scale(1.08)" : "scale(1)",
                  boxShadow: "0 8px 20px rgba(15,23,42,0.1)",
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 1450,
            left: 64,
            right: 64,
            textAlign: "center",
            fontSize: 26,
            fontWeight: 600,
            color: "#334155",
            backgroundColor: "#FFFFFF",
            padding: "16px 24px",
            borderRadius: 16,
          }}
        >
          Educational &amp; factual only. Not investment advice.
        </div>
      )}
    </AbsoluteFill>
  );
};
