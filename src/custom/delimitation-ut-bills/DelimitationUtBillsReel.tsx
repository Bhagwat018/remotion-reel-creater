import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import {
  CivicGridBackdrop,
  CivicWordCaptions,
} from "./components/BackdropAndCaptions";
import {
  Shot1Hook2026,
  Shot2Seats543,
  Shot3Census1971,
  Shot4Delimitation,
  Shot5Parliament888,
  Shot6UnionTerritories,
  Shot7Debate,
  Shot8Share,
  Shot9Poll,
  Shot10Disclaimer,
  Shot11Cta,
} from "./components/ShotComponents";

const T = 8;

export const DelimitationUtBillsReel: React.FC = () => {
  return (
    <AbsoluteFill>
      <CivicGridBackdrop />
      <Audio src={staticFile("reels/delimitation-ut-bills/voice.mp3")} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={112 + T}>
          <Shot1Hook2026 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={105 + T}>
          <Shot2Seats543 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={102 + T}>
          <Shot3Census1971 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={105 + T}>
          <Shot4Delimitation />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={105 + T}>
          <Shot5Parliament888 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={105 + T}>
          <Shot6UnionTerritories />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={105 + T}>
          <Shot7Debate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={105 + T}>
          <Shot8Share />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={95 + T}>
          <Shot9Poll />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={95 + T}>
          <Shot10Disclaimer />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={120}>
          <Shot11Cta />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <CivicWordCaptions />
    </AbsoluteFill>
  );
};
