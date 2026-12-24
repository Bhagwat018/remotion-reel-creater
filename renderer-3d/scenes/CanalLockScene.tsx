import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RealStage } from "../kit/RealStage";
import { RealWater } from "../kit/RealWater";
import { ShipModel, TagPill } from "../kit/primitives";
import wordsData from "../../public/reels/canal-lock-science/words.json";

export const CanalLockScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;

  // Ship Z position: approaches from z=10 -> enters chamber z=0 -> exits to upper lake z=-10
  const shipZ = interpolate(
    t,
    [0, 10, 14, 28, 37.2],
    [10, 2, 0, 0, -10],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Chamber water level rises from y=0.5 to y=3.0 between t=15s and t=26s
  const chamberWaterY = interpolate(
    t,
    [0, 15, 26, 37.2],
    [0.5, 0.5, 3.0, 3.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Rear gate closes at t=11..13s; Front gate opens at t=27..29s
  const rearGateY = interpolate(t, [11, 13], [-2.5, 1.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const frontGateY = interpolate(t, [27, 29], [2.2, -2.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Dynamic phase tag
  let tagText = "50,000 TON SHIP × WATER RAMP";
  let tagBg = "#0f172a";
  if (t >= 7 && t < 15) {
    tagText = "CONCRETE CHAMBER + 2 STEEL GATES";
    tagBg = "#1e3a8a";
  } else if (t >= 15 && t < 27) {
    tagText = "GRAVITY VALVE → WATER RISES";
    tagBg = "#0369a1";
  } else if (t >= 27) {
    tagText = "CANAL LOCK COMPLETE! 🚢";
    tagBg = "#15803d";
  }

  // Word-synced subtitle window (5 words at a time)
  const words = (wordsData as any).words || [];
  const activeIdx = words.findIndex((w: any) => t >= w.start && t <= w.end);
  const windowStart = Math.max(0, (activeIdx === -1 ? 0 : activeIdx) - 2);
  const visibleWords = words.slice(windowStart, windowStart + 6);

  return (
    <div style={{ width, height, position: "relative", background: "#87CEEB" }}>
      <Audio src={staticFile("reels/canal-lock-science/voice.mp3")} />

      <ThreeCanvas width={width} height={height} camera={{ position: [9, 7.5, 11], fov: 45 }}>
        <RealStage />

        {/* Lower Canal Water */}
        <RealWater position={[0, 0.5, 8]} size={[5, 1.0, 10]} />

        {/* Upper Lake Water */}
        <RealWater position={[0, 3.0, -8]} size={[5, 1.0, 10]} />

        {/* Lock Chamber Water (Rises with Gravity) */}
        <RealWater position={[0, chamberWaterY, 0]} size={[4.6, 1.0, 6]} color="#0ea5e9" />

        {/* Concrete Chamber Walls */}
        <mesh position={[-2.6, 1.8, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.6, 4.2, 7]} />
          <meshStandardMaterial color="#64748b" roughness={0.85} />
        </mesh>
        <mesh position={[2.6, 1.8, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.6, 4.2, 7]} />
          <meshStandardMaterial color="#64748b" roughness={0.85} />
        </mesh>

        {/* Rear Steel Gate */}
        <mesh position={[0, rearGateY, 3.2]} castShadow>
          <boxGeometry args={[4.6, 3.4, 0.3]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Front Steel Gate */}
        <mesh position={[0, frontGateY, -3.2]} castShadow>
          <boxGeometry args={[4.6, 3.4, 0.3]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* 50,000-Ton Ship */}
        <ShipModel position={[0, chamberWaterY + 0.35, shipZ]} />
      </ThreeCanvas>

      <TagPill text={tagText} bg={tagBg} />

      {/* Kinetic Word-Synced Subtitles */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: 60,
          right: 60,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 12,
          background: "rgba(15, 23, 42, 0.82)",
          padding: "18px 28px",
          borderRadius: 20,
        }}
      >
        {visibleWords.map((w: any, i: number) => {
          const isActive = t >= w.start && t <= w.end;
          return (
            <span
              key={`${w.word}-${i}`}
              style={{
                fontSize: 42,
                fontWeight: 900,
                fontFamily: "system-ui, -apple-system, sans-serif",
                color: isActive ? "#fbbf24" : "#ffffff",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
