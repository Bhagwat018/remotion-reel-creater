import React, { useMemo } from "react";
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelData, WordTimestamp } from "./schema";
import { ensureFontsLoaded } from "./theme/fonts";
import { resolveTheme, ThemeProvider } from "./theme/theme";
import { Background } from "./components/Background";
import { Stars } from "./components/Stars";
import { HandlePill } from "./components/HandlePill";
import { Captions } from "./components/Captions";
import { SpeakingAvatar } from "./components/SpeakingAvatar";
import { KineticCaptions } from "./components/KineticCaptions";
import { SafeZoneOverlay } from "./components/SafeZoneOverlay";
import { CoverThumbnail } from "./components/CoverThumbnail";
import { CinematicCamera } from "./components/CinematicCamera";
import { AudioWaveformSpectrogram } from "./components/AudioWaveformSpectrogram";
import { MarketTickerTape } from "./components/MarketTickerTape";
import { RefSceneRenderer } from "./theme/refstyle/RefSceneRenderer";
import { REF_COLORS } from "./theme/refstyle/tokens";
import { getSceneComponent } from "./scenes/registry";
import { framesToSec, getSceneWords, resolveSceneTimings } from "./lib/timing";

export interface ReelProps extends ReelData {
  words?: WordTimestamp[] | null;
  [key: string]: unknown;
}

export const Reel: React.FC<ReelProps> = ({ meta, scenes, words }) => {
  ensureFontsLoaded();

  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const currentTimeSec = framesToSec(frame, fps);

  // Single theme instance with optional accent override
  const activeTheme = useMemo(
    () => resolveTheme(meta.accentOverride),
    [meta.accentOverride]
  );

  // Resolve timing for each scene (deriving start/end if words are provided)
  const resolvedScenes = useMemo(
    () => resolveSceneTimings(scenes, fps, words),
    [scenes, fps, words]
  );

  // Find active scene for captions and stars seeding
  const activeScene = useMemo(() => {
    return (
      resolvedScenes.find(
        (s) => currentTimeSec >= s.startSec && currentTimeSec < s.endSec
      ) || resolvedScenes[0]
    );
  }, [resolvedScenes, currentTimeSec]);

  // Compute active captions words for currently active scene
  const activeWords = useMemo(() => {
    if (!activeScene) return [];
    return getSceneWords(activeScene, currentTimeSec, words);
  }, [activeScene, currentTimeSec, words]);

  // Voice audio source
  const voiceSrc = useMemo(() => {
    if (!meta.voiceFile) return null;
    const clean = meta.voiceFile.replace(/^\/?public\//, "").replace(/^\//, "");
    return staticFile(clean);
  }, [meta.voiceFile]);

  // Background music with intelligent ducking
  const bgmSrc = useMemo(() => {
    if (!meta.bgm) return null;
    let path = typeof meta.bgm === "string" ? meta.bgm : "bgm/cyber-groove.mp3";
    path = path.replace(/^\/?public\//, "").replace(/^\//, "");
    return staticFile(path);
  }, [meta.bgm]);

  // Avatar config: Default to false (clean viral style) unless explicitly enabled in meta
  const isRefStyle =
    meta.theme === "refstyle" ||
    resolvedScenes.some((s) => (s.data as any).type === "refstyle");
  const avatarEnabled = isRefStyle ? meta.avatar?.enabled === true : meta.avatar?.enabled === true;
  const avatarPosition = meta.avatar?.position || "left";
  const captionStyle = isRefStyle
    ? "none"
    : meta.captionStyle || (avatarEnabled ? "bubble" : "kinetic");

  return (
    <ThemeProvider theme={activeTheme}>
      <div
        style={{
          position: "relative",
          width: activeTheme.layout.width,
          height: activeTheme.layout.height,
          backgroundColor: isRefStyle
            ? (meta.broll?.enabled ? "#0a0e16" : REF_COLORS.bgMid)
            : activeTheme.colors.bg,
          overflow: "hidden",
        }}
      >
        {/* Dark grid + corner stars only for non-refstyle reels */}
        {!isRefStyle && <Background />}
        {!isRefStyle && <Stars sceneId={activeScene?.data.id} />}

        {/* Audio voice track */}
        {voiceSrc && <Audio src={voiceSrc} />}

        {/* Background Music with Intelligent Auto-Ducking */}
        {bgmSrc && (
          <Audio
            src={bgmSrc}
            volume={(f) => {
              const tSec = f / fps;
              const talking =
                words && words.length > 0
                  ? words.some(
                    (w) =>
                      tSec >= w.startSec - 0.12 && tSec <= w.endSec + 0.12
                  )
                  : true;
              return talking ? 0.06 : (meta.bgmVolume || 0.22);
            }}
            loop
          />
        )}

        {/* Scene sequences with dynamic SFX */}
        {resolvedScenes.map((scene, sceneIndex) => {
          const isSceneRef = isRefStyle || (scene.data as any).type === "refstyle";
          const SceneComponent = getSceneComponent(scene.data.type);
          // Hard cuts in refstyle (0 crossfade overlap), smooth blend in legacy reels
          const crossfadeFrames = isSceneRef ? 0 : activeTheme.motion.sceneCrossfadeFrames;
          const sequenceDuration = scene.durationInFrames + crossfadeFrames;

          // Smart context-aware sound effect
          const sfxFile = isSceneRef
            ? "sfx/pop.mp3"
            : scene.data.type === "chart" || scene.data.type === "stat"
              ? "sfx/ding.mp3"
              : scene.data.type === "code" || scene.data.type === "flow" || scene.data.type === "bot"
                ? "sfx/pop.mp3"
                : "sfx/whoosh.mp3";

          return (
            <Sequence
              key={scene.data.id}
              from={scene.startFrame}
              durationInFrames={sequenceDuration}
              name={`[${scene.data.type}] ${scene.data.id}`}
            >
              {/* Subtle Scene Transition SFX */}
              {sceneIndex > 0 && (
                <Audio src={staticFile(sfxFile)} volume={isSceneRef ? 0.14 : 0.22} />
              )}
              {isSceneRef ? (
                <RefSceneRenderer
                  scene={scene.data as any}
                  sceneIndex={sceneIndex}
                  durationInFrames={sequenceDuration}
                  handle={meta.handle}
                  brollEnabled={meta.broll?.enabled === true}
                  overlayOpacity={(meta.broll as any)?.overlayOpacity}
                />
              ) : (
                <CinematicCamera sceneType={scene.data.type} durationInFrames={sequenceDuration}>
                  <SceneComponent
                    {...scene.data}
                    sceneIndex={sceneIndex}
                    slug={meta.slug}
                    durationInFrames={sequenceDuration}
                  />
                </CinematicCamera>
              )}
            </Sequence>
          );
        })}

        {/* Subtitles: Avatar Bubble and/or Viral Kinetic Pop Captions */}
        {(captionStyle === "bubble" || captionStyle === "both") && (
          avatarEnabled ? (
            <SpeakingAvatar
              words={activeWords}
              enabled={true}
              position={avatarPosition}
            />
          ) : (
            <Captions words={activeWords} enabled={meta.captions ?? true} />
          )
        )}

        {(captionStyle === "kinetic" || captionStyle === "both") && (
          <KineticCaptions words={activeWords} enabled={meta.captions ?? true} />
        )}

        {/* Fixed bottom handle pill (only when explicitly requested) */}
        {!isRefStyle && meta.showHandle && <HandlePill handle={meta.handle} />}

        {/* Live Scrolling Financial Market Ticker (Bloomberg / CNBC Style) */}
        {!isRefStyle && meta.showTicker === true && (
          <MarketTickerTape
            position={meta.tickerPosition ?? "bottom"}
            bottomOffset={meta.tickerBottomOffset ?? 130}
          />
        )}

        {/* Real-time Speech-reactive Audio Waveform Spectrogram */}
        {!isRefStyle && (
          <AudioWaveformSpectrogram
            isTalking={
              words && words.length > 0
                ? words.some((w) => currentTimeSec >= w.startSec - 0.1 && currentTimeSec <= w.endSec + 0.1)
                : true
            }
            style={{
              position: "absolute",
              bottom: 38,
              right: 48,
            }}
          />
        )}

        {/* Social Safe Zone Overlay (Instagram & YouTube Shorts UI Guides) */}
        <SafeZoneOverlay visible={Boolean(meta.showSafeZone)} />

        {/* Frame 0-3 Poster Injection (0.13s — guarantees platform thumbnail is cover image) */}
        {frame < 4 && meta.coverIntro && (
          <Sequence durationInFrames={4}>
            <CoverThumbnail meta={meta} scenes={scenes} />
          </Sequence>
        )}
      </div>
    </ThemeProvider>
  );
};

