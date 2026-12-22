import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { BullionCanvasBg, KineticCaptions, WordSyncPop } from "./components/MotionPrimitives";
import {
  PeakCrashHero,
  PriceDropArrow,
  HookQuestionTag,
  BullionBarIcon,
  SparkleAccent,
  ShaadiRingCard,
  InvestChartCard,
  ShockwaveBadge,
  ImpactTagStrip,
  SpotPriceTicker,
  Purity24KSeal,
  LiveDotPulse,
  RangeBandPill,
} from "./components/HookAndImpact";
import {
  ReasonOneBadge,
  UsFedBadge,
  RateHikeGauge,
  FedSignalTag,
  RateArrowUp,
  DollarVsGoldSeesaw,
  PressureClamp,
  DollarCoinIcon,
  CauseEffectArrow,
  MatlabPill,
} from "./components/FedAndDollar";
import {
  ReasonTwoBadge,
  CentralBankVault,
  IngotStack321T,
  Q3StampBadge,
  DipAccumulationRadar,
  WhaleBadge,
  VaultLockIcon,
  ReasonThreeBadge,
  EtfVaultCard,
  CroreCounter49399,
  InflowBarChart,
  DigitalGoldChip,
  PaperGoldVsJewellery,
  TrendArrowUp,
} from "./components/CentralBankAndEtf";
import {
  VolatilityWaveMeter,
  AhaBurstRing,
  ShareForwardCard,
  FriendPingBadge,
  EducationalShield,
  DisclaimerBanner,
  PollVoteSplit,
  TechWithGenzFollow,
  LoopArrowBadge,
} from "./components/PayoffAndCta";
import { THEME } from "./theme";

const ShotFrame: React.FC<{
  shotIndex: number;
  accent?: string;
  zoomDir?: "in" | "out";
  children: React.ReactNode;
}> = ({ shotIndex, accent = THEME.amber, zoomDir = "in", children }) => {
  const frame = useCurrentFrame();
  const scale = zoomDir === "in" ? interpolate(frame, [0, 90], [1.0, 1.06], { extrapolateRight: "clamp" }) : interpolate(frame, [0, 90], [1.06, 1.0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <BullionCanvasBg accent={accent} shotIndex={shotIndex} />
      <AbsoluteFill
        style={{
          padding: "300px 48px 220px 48px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: 36,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const GoldRateVolatileReel: React.FC = () => {
  const T = 8;
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgBase }}>
      <Audio src={staticFile("reels/gold-rate-volatile/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: 0 - 90 (90f) */}
        <TransitionSeries.Sequence durationInFrames={90 + T}>
          <ShotFrame shotIndex={0} accent={THEME.crimson} zoomDir="in">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
              <WordSyncPop triggerFrame={0} direction="down"><HookQuestionTag /></WordSyncPop>
              <WordSyncPop triggerFrame={2} direction="scale"><BullionBarIcon /></WordSyncPop>
            </div>
            <WordSyncPop triggerFrame={0} direction="scale" style={{ width: "100%" }}><PeakCrashHero /></WordSyncPop>
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <WordSyncPop triggerFrame={10} direction="up"><PriceDropArrow /></WordSyncPop>
              <WordSyncPop triggerFrame={18} direction="scale"><SparkleAccent color={THEME.crimson} /></WordSyncPop>
            </div>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: 90 - 162 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <ShotFrame shotIndex={1} accent={THEME.amber} zoomDir="out">
            <WordSyncPop triggerFrame={0} direction="down"><ImpactTagStrip /></WordSyncPop>
            <div style={{ display: "flex", gap: 20, width: "100%" }}>
              <WordSyncPop triggerFrame={0} direction="left" style={{ flex: 1, display: "flex" }}><ShaadiRingCard /></WordSyncPop>
              <WordSyncPop triggerFrame={12} direction="right" style={{ flex: 1, display: "flex" }}><InvestChartCard /></WordSyncPop>
            </div>
            <WordSyncPop triggerFrame={30} direction="scale" idle="pulse"><ShockwaveBadge /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: 162 - 258 (96f) */}
        <TransitionSeries.Sequence durationInFrames={96 + T}>
          <ShotFrame shotIndex={2} accent={THEME.teal} zoomDir="in">
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
              <WordSyncPop triggerFrame={0} direction="left"><LiveDotPulse /></WordSyncPop>
              <WordSyncPop triggerFrame={8} direction="right"><Purity24KSeal /></WordSyncPop>
            </div>
            <WordSyncPop triggerFrame={12} direction="scale" style={{ width: "100%" }}><SpotPriceTicker /></WordSyncPop>
            <WordSyncPop triggerFrame={36} direction="up"><RangeBandPill /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: 258 - 354 (96f) */}
        <TransitionSeries.Sequence durationInFrames={96 + T}>
          <ShotFrame shotIndex={3} accent={THEME.crimson} zoomDir="out">
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
              <WordSyncPop triggerFrame={0} direction="left"><ReasonOneBadge /></WordSyncPop>
              <WordSyncPop triggerFrame={10} direction="right"><RateArrowUp /></WordSyncPop>
            </div>
            <WordSyncPop triggerFrame={12} direction="down"><UsFedBadge /></WordSyncPop>
            <WordSyncPop triggerFrame={22} direction="scale" style={{ width: "100%" }}><RateHikeGauge /></WordSyncPop>
            <WordSyncPop triggerFrame={42} direction="up"><FedSignalTag /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: 354 - 429 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotFrame shotIndex={4} accent={THEME.teal} zoomDir="in">
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <WordSyncPop triggerFrame={0} direction="left"><MatlabPill /></WordSyncPop>
              <WordSyncPop triggerFrame={6} direction="scale"><DollarCoinIcon /></WordSyncPop>
            </div>
            <WordSyncPop triggerFrame={10} direction="scale" style={{ width: "100%" }}><DollarVsGoldSeesaw /></WordSyncPop>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <WordSyncPop triggerFrame={24} direction="left"><CauseEffectArrow /></WordSyncPop>
              <WordSyncPop triggerFrame={30} direction="up"><PressureClamp /></WordSyncPop>
            </div>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: 429 - 522 (93f) */}
        <TransitionSeries.Sequence durationInFrames={93 + T}>
          <ShotFrame shotIndex={5} accent={THEME.amber} zoomDir="in">
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
              <WordSyncPop triggerFrame={0} direction="left"><ReasonTwoBadge /></WordSyncPop>
              <WordSyncPop triggerFrame={8} direction="right"><Q3StampBadge /></WordSyncPop>
            </div>
            <WordSyncPop triggerFrame={10} direction="down"><CentralBankVault /></WordSyncPop>
            <WordSyncPop triggerFrame={24} direction="scale" style={{ width: "100%" }}><IngotStack321T /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: 522 - 621 (99f) */}
        <TransitionSeries.Sequence durationInFrames={99 + T}>
          <ShotFrame shotIndex={6} accent={THEME.teal} zoomDir="out">
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
              <WordSyncPop triggerFrame={0} direction="down"><WhaleBadge /></WordSyncPop>
              <WordSyncPop triggerFrame={10} direction="scale"><VaultLockIcon /></WordSyncPop>
            </div>
            <WordSyncPop triggerFrame={14} direction="scale" style={{ width: "100%" }}><DipAccumulationRadar /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8: 621 - 696 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotFrame shotIndex={7} accent={THEME.teal} zoomDir="in">
            <WordSyncPop triggerFrame={0} direction="down"><ReasonThreeBadge /></WordSyncPop>
            <WordSyncPop triggerFrame={8} direction="left"><EtfVaultCard /></WordSyncPop>
            <WordSyncPop triggerFrame={18} direction="scale" style={{ width: "100%" }}><CroreCounter49399 /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: 696 - 774 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <ShotFrame shotIndex={8} accent={THEME.amber} zoomDir="out">
            <WordSyncPop triggerFrame={0} direction="down"><DigitalGoldChip /></WordSyncPop>
            <WordSyncPop triggerFrame={6} direction="up" style={{ width: "100%" }}><InflowBarChart /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: 774 - 846 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <ShotFrame shotIndex={9} accent={THEME.teal} zoomDir="in">
            <WordSyncPop triggerFrame={0} direction="scale"><TrendArrowUp /></WordSyncPop>
            <WordSyncPop triggerFrame={8} direction="scale" style={{ width: "100%" }}><PaperGoldVsJewellery /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: 846 - 918 (72f) - AHA PEAK */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <ShotFrame shotIndex={10} accent={THEME.amber} zoomDir="in">
            <WordSyncPop triggerFrame={0} direction="down" idle="pulse"><AhaBurstRing /></WordSyncPop>
            <WordSyncPop triggerFrame={10} direction="scale" style={{ width: "100%" }}><VolatilityWaveMeter /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: 918 - 999 (81f) */}
        <TransitionSeries.Sequence durationInFrames={81 + T}>
          <ShotFrame shotIndex={11} accent={THEME.teal} zoomDir="out">
            <WordSyncPop triggerFrame={0} direction="down"><FriendPingBadge /></WordSyncPop>
            <WordSyncPop triggerFrame={8} direction="up" style={{ width: "100%" }}><ShareForwardCard /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: 999 - 1068 (69f) */}
        <TransitionSeries.Sequence durationInFrames={69 + T}>
          <ShotFrame shotIndex={12} accent={THEME.teal} zoomDir="in">
            <WordSyncPop triggerFrame={0} direction="scale" style={{ width: "100%" }}><EducationalShield /></WordSyncPop>
            <WordSyncPop triggerFrame={12} direction="up"><DisclaimerBanner /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14: 1068 - 1170 (102f) */}
        <TransitionSeries.Sequence durationInFrames={102}>
          <ShotFrame shotIndex={13} accent={THEME.amber} zoomDir="in">
            <WordSyncPop triggerFrame={0} direction="scale" style={{ width: "100%" }}><PollVoteSplit /></WordSyncPop>
            <WordSyncPop triggerFrame={20} direction="up" idle="pulse"><TechWithGenzFollow /></WordSyncPop>
            <WordSyncPop triggerFrame={32} direction="up"><LoopArrowBadge /></WordSyncPop>
          </ShotFrame>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <KineticCaptions />
    </AbsoluteFill>
  );
};
