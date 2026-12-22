import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { whoosh, uiSwitch } from "@remotion/sfx";
import { AnimatedLightBg, CameraDrift, KineticCaptions, VoiceReactiveStrip } from "./components/MotionPrimitives";
import { Shot01Hook, Shot02Myth, Shot03Twist, Shot04Prism, Shot05Sebi } from "./components/HeroComponentsA";
import { Shot06SmartMove, Shot07OldSize, Shot08HalfCut, Shot09AhaOfs, Shot10Promoters } from "./components/HeroComponentsB";
import { Shot11Growth, Shot12Turnaround, Shot13Listing, Shot14Poll, Shot15Cta } from "./components/HeroComponentsC";
import { PALETTE, SHOT_TIMINGS } from "./theme";

const TRANSITION_FRAMES = 8;

const SHOTS: Array<{
  id: string;
  duration: number;
  accent: string;
  Component: React.FC;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
}> = [
  { id: "s01", duration: 54 + TRANSITION_FRAMES, accent: PALETTE.coral, Component: Shot01Hook, zoomFrom: 1.0, zoomTo: 1.06 },
  { id: "s02", duration: 60 + TRANSITION_FRAMES, accent: PALETTE.coral, Component: Shot02Myth, panX: 12 },
  { id: "s03", duration: 108 + TRANSITION_FRAMES, accent: PALETTE.amber, Component: Shot03Twist, zoomFrom: 1.08, zoomTo: 1.0 },
  { id: "s04", duration: 84 + TRANSITION_FRAMES, accent: PALETTE.indigo, Component: Shot04Prism, panY: -10 },
  { id: "s05", duration: 90 + TRANSITION_FRAMES, accent: PALETTE.emerald, Component: Shot05Sebi, zoomFrom: 1.0, zoomTo: 1.07 },
  { id: "s06", duration: 75 + TRANSITION_FRAMES, accent: PALETTE.indigo, Component: Shot06SmartMove, zoomFrom: 1.06, zoomTo: 1.0 },
  { id: "s07", duration: 75 + TRANSITION_FRAMES, accent: PALETTE.coral, Component: Shot07OldSize, zoomFrom: 1.0, zoomTo: 1.05 },
  { id: "s08", duration: 114 + TRANSITION_FRAMES, accent: PALETTE.emerald, Component: Shot08HalfCut, zoomFrom: 1.02, zoomTo: 1.08 },
  { id: "s09", duration: 66 + TRANSITION_FRAMES, accent: PALETTE.amber, Component: Shot09AhaOfs, zoomFrom: 1.08, zoomTo: 1.0 },
  { id: "s10", duration: 81 + TRANSITION_FRAMES, accent: PALETTE.indigo, Component: Shot10Promoters, panX: -10 },
  { id: "s11", duration: 54 + TRANSITION_FRAMES, accent: PALETTE.emerald, Component: Shot11Growth, zoomFrom: 1.0, zoomTo: 1.06 },
  { id: "s12", duration: 54 + TRANSITION_FRAMES, accent: PALETTE.emerald, Component: Shot12Turnaround, zoomFrom: 1.0, zoomTo: 1.05 },
  { id: "s13", duration: 69 + TRANSITION_FRAMES, accent: PALETTE.amber, Component: Shot13Listing, zoomFrom: 1.0, zoomTo: 1.05 },
  { id: "s14", duration: 81 + TRANSITION_FRAMES, accent: PALETTE.indigo, Component: Shot14Poll, panY: 8 },
  { id: "s15", duration: 80, accent: PALETTE.indigo, Component: Shot15Cta, zoomFrom: 1.02, zoomTo: 1.0 },
];

const getTransition = (idx: number) => {
  const mod = idx % 4;
  if (mod === 0) return slide({ direction: "from-right" });
  if (mod === 1) return wipe({ direction: "from-bottom-left" });
  if (mod === 2) return flip({ direction: "from-left" });
  return clockWipe({ width: 1080, height: 1920 });
};

export const OyoPrismV2Reel: React.FC = () => {
  const voiceSrc = staticFile("reels/oyo-prism-ipo/voice.mp3");

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase }}>
      <Audio src={voiceSrc} volume={1.0} />

      {/* Exact-frame SFX on major shot cuts */}
      {SHOT_TIMINGS.slice(1).map((s, idx) => (
        <Sequence key={s.id} from={s.start} durationInFrames={20}>
          <Audio src={idx % 2 === 0 ? whoosh : uiSwitch} volume={0.18} />
        </Sequence>
      ))}

      <TransitionSeries>
        {SHOTS.map((shot, idx) => {
          const { Component } = shot;
          return (
            <React.Fragment key={shot.id}>
              <TransitionSeries.Sequence durationInFrames={shot.duration}>
                <AbsoluteFill>
                  <AnimatedLightBg accent={shot.accent} seed={idx} />
                  <CameraDrift
                    zoomFrom={shot.zoomFrom}
                    zoomTo={shot.zoomTo}
                    panX={shot.panX}
                    panY={shot.panY}
                  >
                    <Component />
                  </CameraDrift>
                </AbsoluteFill>
              </TransitionSeries.Sequence>
              {idx < SHOTS.length - 1 && (
                <TransitionSeries.Transition
                  presentation={getTransition(idx) as any}
                  timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      <VoiceReactiveStrip audioSrc={voiceSrc} accent={PALETTE.indigo} />
      <KineticCaptions accent={PALETTE.indigo} />
    </AbsoluteFill>
  );
};
