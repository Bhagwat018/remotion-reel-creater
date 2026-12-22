import React from "react";
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IndustrialBlueprintHook } from "./IndustrialBlueprintHook";
import { PriceBandSlider } from "./PriceBandSlider";
import { InfraBoomTower } from "./InfraBoomTower";
import { PeerValuationScale } from "./PeerValuationScale";
import { ForgeSaveCta } from "./ForgeSaveCta";
import { ForgeWordCaptions, WordTimestamp } from "./ForgeWordCaptions";
import wordsData from "../../../public/reels/lalbaba-engineering-ipo/words.json";

export const LalbabaEngineeringReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const words = (wordsData as { words?: WordTimestamp[] }).words || (wordsData as WordTimestamp[]);

  const showDisclaimer = frame >= durationInFrames - Math.round(1.5 * fps);

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: "#0E1117",
        backgroundImage:
          "linear-gradient(rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.06) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Voiceover */}
      <Audio src={staticFile("reels/lalbaba-engineering-ipo/voice.mp3")} />

      {/* Scene 1: 0.0s - 6.2s */}
      <Sequence from={0} durationInFrames={Math.round(6.2 * fps)}>
        <IndustrialBlueprintHook />
      </Sequence>

      {/* Scene 2: 6.2s - 11.8s */}
      <Sequence from={Math.round(6.2 * fps)} durationInFrames={Math.round(5.6 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <PriceBandSlider />
      </Sequence>

      {/* Scene 3: 11.8s - 18.0s */}
      <Sequence from={Math.round(11.8 * fps)} durationInFrames={Math.round(6.2 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <InfraBoomTower />
      </Sequence>

      {/* Scene 4: 18.0s - 24.5s */}
      <Sequence from={Math.round(18.0 * fps)} durationInFrames={Math.round(6.5 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <PeerValuationScale />
      </Sequence>

      {/* Scene 5: 24.5s - 28.81s */}
      <Sequence from={Math.round(24.5 * fps)} durationInFrames={durationInFrames - Math.round(24.5 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <ForgeSaveCta />
      </Sequence>

      {/* Word-by-word animated captions */}
      <ForgeWordCaptions words={words} />

      {/* Last 1.5s SEBI-safe disclaimer */}
      {showDisclaimer && (
        <div
          style={{
            position: "absolute",
            bottom: 180,
            left: 64,
            right: 64,
            textAlign: "center",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 22,
            color: "#94A3B8",
            background: "rgba(14, 17, 23, 0.85)",
            padding: "8px 16px",
            borderRadius: 8,
          }}
        >
          Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
        </div>
      )}
    </div>
  );
};
