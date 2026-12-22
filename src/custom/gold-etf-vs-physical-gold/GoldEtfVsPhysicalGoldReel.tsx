import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import {
  IvoryGridBackdrop,
  KineticWordCaptions,
} from "./components/BackdropAndCaptions";
import {
  Shot1Hook,
  Shot2Problem,
  Shot3PhysicalMaking,
  Shot4PhysicalGst,
  Shot5DigitalGst,
  Shot6DigitalSpread,
  Shot7EtfZero,
  Shot8EtfExpense,
  Shot9AhaPayoff,
  Shot10Share,
  Shot11Poll,
  Shot12Disclaimer,
  Shot13Cta,
} from "./components/ShotComponents";

const T = 8; // 8-frame transition overlap

export const GoldEtfVsPhysicalGoldReel: React.FC = () => {
  return (
    <AbsoluteFill>
      <IvoryGridBackdrop />
      <Audio src={staticFile("reels/gold-etf-vs-physical-gold/voice.mp3")} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={122 + T}>
          <Shot1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={151 + T}>
          <Shot2Problem />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={152 + T}>
          <Shot3PhysicalMaking />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip()}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={129 + T}>
          <Shot4PhysicalGst />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={132 + T}>
          <Shot5DigitalGst />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1080, height: 1920 })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={121 + T}>
          <Shot6DigitalSpread />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={158 + T}>
          <Shot7EtfZero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={117 + T}>
          <Shot8EtfExpense />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip()}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={150 + T}>
          <Shot9AhaPayoff />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={133 + T}>
          <Shot10Share />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={89 + T}>
          <Shot11Poll />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={103 + T}>
          <Shot12Disclaimer />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T })}
        />
        <TransitionSeries.Sequence durationInFrames={137}>
          <Shot13Cta />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <KineticWordCaptions />
    </AbsoluteFill>
  );
};
