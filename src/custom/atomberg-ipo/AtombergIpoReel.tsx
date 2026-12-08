import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { CaptionBar, LightAnimatedBg } from "./components/Primitives";
import {
  Shot1Hook,
  Shot2Dates,
  Shot3PriceBand,
  Shot4IssueSize,
  Shot5OfsSplit,
  Shot6SixtyEightPercent,
  Shot7Revenue,
} from "./components/ShotVisualsA";
import {
  Shot8NetLoss,
  Shot9FreshIssue,
  Shot10AhaPayoff,
  Shot11Share,
  Shot12Disclaimer,
  Shot13Comment,
  Shot14Cta,
} from "./components/ShotVisualsB";
import { PALETTE } from "./theme";

const TRANSITION_FRAMES = 8;

const SHOTS = [
  { id: 1, start: 0, dur: 72 + TRANSITION_FRAMES, bg: PALETTE.bgMint, accent: PALETTE.teal, Comp: Shot1Hook },
  { id: 2, start: 72, dur: 87 + TRANSITION_FRAMES, bg: PALETTE.bgWarm, accent: PALETTE.amber, Comp: Shot2Dates },
  { id: 3, start: 159, dur: 78 + TRANSITION_FRAMES, bg: PALETTE.bgMint, accent: PALETTE.teal, Comp: Shot3PriceBand },
  { id: 4, start: 237, dur: 84 + TRANSITION_FRAMES, bg: PALETTE.bgWarm, accent: PALETTE.amber, Comp: Shot4IssueSize },
  { id: 5, start: 321, dur: 90 + TRANSITION_FRAMES, bg: PALETTE.bgRose, accent: PALETTE.crimson, Comp: Shot5OfsSplit },
  { id: 6, start: 411, dur: 90 + TRANSITION_FRAMES, bg: PALETTE.bgRose, accent: PALETTE.crimson, Comp: Shot6SixtyEightPercent },
  { id: 7, start: 501, dur: 93 + TRANSITION_FRAMES, bg: PALETTE.bgMint, accent: PALETTE.teal, Comp: Shot7Revenue },
  { id: 8, start: 594, dur: 96 + TRANSITION_FRAMES, bg: PALETTE.bgRose, accent: PALETTE.crimson, Comp: Shot8NetLoss },
  { id: 9, start: 690, dur: 99 + TRANSITION_FRAMES, bg: PALETTE.bgMint, accent: PALETTE.teal, Comp: Shot9FreshIssue },
  { id: 10, start: 789, dur: 96 + TRANSITION_FRAMES, bg: PALETTE.bgWarm, accent: PALETTE.crimson, Comp: Shot10AhaPayoff },
  { id: 11, start: 885, dur: 99 + TRANSITION_FRAMES, bg: PALETTE.bgWarm, accent: PALETTE.amber, Comp: Shot11Share },
  { id: 12, start: 984, dur: 90 + TRANSITION_FRAMES, bg: PALETTE.bgBase, accent: PALETTE.inkMuted, Comp: Shot12Disclaimer },
  { id: 13, start: 1074, dur: 81 + TRANSITION_FRAMES, bg: PALETTE.bgMint, accent: PALETTE.teal, Comp: Shot13Comment },
  { id: 14, start: 1155, dur: 60, bg: PALETTE.bgMint, accent: PALETTE.teal, Comp: Shot14Cta },
];

const getTransition = (idx: number) => {
  const mod = idx % 4;
  if (mod === 0) return slide({ direction: "from-right" });
  if (mod === 1) return wipe({ direction: "from-bottom" });
  if (mod === 2) return flip({ direction: "from-left" });
  return clockWipe({ width: 1080, height: 1920 });
};

export const AtombergIpoReel: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase }}>
      <Audio src={staticFile("reels/atomberg-ipo/voice.mp3")} />

      <TransitionSeries>
        {SHOTS.map((s, idx) => {
          const Comp = s.Comp;
          return (
            <React.Fragment key={s.id}>
              <TransitionSeries.Sequence durationInFrames={s.dur}>
                <AbsoluteFill>
                  <LightAnimatedBg accent={s.accent} tint={s.bg} />
                  <Comp absFrame={s.start} />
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

      {/* Word-by-word captions in dedicated caption zone (y: 1430-1600) */}
      <CaptionBar />
    </AbsoluteFill>
  );
};
