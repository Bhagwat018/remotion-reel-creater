import React from "react";
import { CalculateMetadataFunction, Composition, Still } from "remotion";
import { Reel, ReelProps } from "./Reel";
import { CoverThumbnail } from "./components/CoverThumbnail";
import { LalbabaEngineeringReel } from "./custom/lalbaba/LalbabaEngineeringReel";
import { OyoPrismReel } from "./custom/oyo/OyoPrismReel";
import { OyoPrismV2Reel } from "./custom/oyo-prism-v2/OyoPrismV2Reel";
import { OyoPrismV3Reel } from "./custom/oyo-prism-v3/OyoPrismV3Reel";
import { PhonePePauseReel } from "./custom/phonepe/PhonePePauseReel";
import { PhonePeIpoPauseV2Reel } from "./custom/phonepe-v2/PhonePeIpoPauseV2Reel";
import { ZeptoBoatReel } from "./custom/zeptoboat/ZeptoBoatReel";
import { ZeptoVsBoatV2Reel } from "./custom/zepto-vs-boat-v2/ZeptoVsBoatV2Reel";
import { GoldRateVolatileReel } from "./custom/gold-rate-volatile/GoldRateVolatileReel";
import { OyoIpo2026Reel } from "./custom/oyo-ipo-2026/OyoIpo2026Reel";
import { GoldEtfVsPhysicalGoldReel } from "./custom/gold-etf-vs-physical-gold/GoldEtfVsPhysicalGoldReel";
import { DelimitationUtBillsReel } from "./custom/delimitation-ut-bills/DelimitationUtBillsReel";
import { AtombergIpoReel } from "./custom/atomberg-ipo/AtombergIpoReel";
import { RbiPolymerNotesReel } from "./custom/rbi-polymer-notes/RbiPolymerNotesReel";
import { EightMainboardIposReel } from "./custom/8-mainboard-ipos-dec/EightMainboardIposReel";
import { MehtaHitechIpoReel } from "./custom/mehta-hitech-ipo/MehtaHitechIpoReel";
import { ThreeIpoClosingReel } from "./custom/3-ipo-closing-8-dec/ThreeIpoClosingReel";
import { PreMarketChecklist915Reel } from "./custom/pre-market-checklist-915/PreMarketChecklist915Reel";
import { ThreeBigIposReel } from "./custom/three-big-ipos-dec-2026/ThreeBigIposReel";
import { FedGoldDecisionReel } from "./custom/fed-gold-decision-2026/FedGoldDecisionReel";
import { Dec7IpoRealityReel } from "./custom/dec-7-ipo-reality/Dec7IpoRealityReel";
import { RbiScamRefund2027Reel } from "./custom/rbi-scam-refund-2027/RbiScamRefund2027Reel";
import { FibeIpoReel } from "./custom/fibe-ipo/FibeIpoReel";
import { RbiPlasticNotes2027Reel } from "./custom/rbi-plastic-notes-2027/RbiPlasticNotes2027Reel";
import { SwpVsSipSalaryReel } from "./custom/swp-vs-sip-salary/SwpVsSipSalaryReel";
import { theme } from "./theme/theme";
import { computeReelDurationInFrames, resolveSceneTimings } from "./lib/timing";

export type RootReelProps = ReelProps;

const defaultFallbackProps: RootReelProps = {
  meta: {
    slug: "runtime-reel",
    title: "Tech with GenZ",
    handle: "@techwith.genz",
    voiceFile: "voice.mp3",
    loop: true,
    captions: true,
    avatar: { enabled: true, position: "left" },
    bgm: true,
    bgmVolume: 0.18,
    captionStyle: "bubble",
    showSafeZone: false,
    showHandle: false,
    showTicker: false,
    tickerPosition: "bottom",
    tickerBottomOffset: 130,
    manychatHook: false,
    coverIntro: false,
  },
  scenes: [
    {
      id: "s1-hook",
      type: "title",
      startSec: 0,
      endSec: 4,
      voice: "Welcome to Tech with Gen Z",
      headline: "RUNTIME *VIDEO* ENGINE",
      leadIn: undefined,
    },
  ],
};

const resolveEffectiveProps = (props: RootReelProps): RootReelProps => {
  if (props.scenes && Array.isArray(props.scenes) && props.scenes.length > 0) {
    return props;
  }
  return defaultFallbackProps;
};

export const calculateReelMetadata: CalculateMetadataFunction<RootReelProps> = async ({
  props,
}) => {
  const effectiveProps = resolveEffectiveProps(props);
  const fps = theme.motion.fps;
  const resolvedScenes = resolveSceneTimings(
    effectiveProps.scenes || [],
    fps,
    effectiveProps.words
  );
  const durationInFrames = computeReelDurationInFrames(
    resolvedScenes,
    fps,
    effectiveProps.meta?.theme === "refstyle" ? 0.0 : 0.5
  );

  return {
    durationInFrames,
    fps,
    width: theme.layout.width,
    height: theme.layout.height,
    props: effectiveProps,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel"
        component={Reel as unknown as React.FC<RootReelProps>}
        calculateMetadata={calculateReelMetadata}
        defaultProps={defaultFallbackProps}
        fps={theme.motion.fps}
        width={theme.layout.width}
        height={theme.layout.height}
      />
      <Still
        id="Cover"
        component={CoverThumbnail as unknown as React.FC<RootReelProps>}
        defaultProps={defaultFallbackProps}
        width={theme.layout.width}
        height={theme.layout.height}
      />
      <Composition
        id="AtombergIpoReel"
        component={AtombergIpoReel}
        durationInFrames={1215}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EightMainboardIposReel"
        component={EightMainboardIposReel}
        durationInFrames={1177}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MehtaHitechIpoReel"
        component={MehtaHitechIpoReel}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LalbabaEngineeringReel"
        component={LalbabaEngineeringReel}
        durationInFrames={864}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoldEtfVsPhysicalGoldReel"
        component={GoldEtfVsPhysicalGoldReel}
        durationInFrames={1694}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DelimitationUtBillsReel"
        component={DelimitationUtBillsReel}
        durationInFrames={1154}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OyoPrismReel"
        component={OyoPrismReel}
        durationInFrames={1133}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OyoPrismV2Reel"
        component={OyoPrismV2Reel}
        durationInFrames={1145}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OyoIpo2026Reel"
        component={OyoIpo2026Reel}
        durationInFrames={1803}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OyoPrismV3Reel"
        component={OyoPrismV3Reel}
        durationInFrames={1146}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PhonePePauseReel"
        component={PhonePePauseReel}
        durationInFrames={1005}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ZeptoBoatReel"
        component={ZeptoBoatReel}
        durationInFrames={976}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PhonePeIpoPauseV2Reel"
        component={PhonePeIpoPauseV2Reel}
        durationInFrames={1014}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ZeptoVsBoatV2Reel"
        component={ZeptoVsBoatV2Reel}
        durationInFrames={987}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoldRateVolatile"
        component={GoldRateVolatileReel}
        durationInFrames={1170}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RbiPolymerNotes"
        component={RbiPolymerNotesReel}
        durationInFrames={1098}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ThreeIpoClosing"
        component={ThreeIpoClosingReel}
        durationInFrames={1662}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PreMarketChecklist915"
        component={PreMarketChecklist915Reel}
        durationInFrames={1316}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ThreeBigIposDec2026"
        component={ThreeBigIposReel}
        durationInFrames={1338}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FedGoldDecision2026"
        component={FedGoldDecisionReel}
        durationInFrames={1239}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Dec7IpoRealityReel"
        component={Dec7IpoRealityReel}
        durationInFrames={1327}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RbiScamRefund2027"
        component={RbiScamRefund2027Reel}
        durationInFrames={1290}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FibeIpoReel"
        component={FibeIpoReel}
        durationInFrames={1365}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RbiPlasticNotes2027"
        component={RbiPlasticNotes2027Reel}
        durationInFrames={1233}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SwpVsSipSalaryReel"
        component={SwpVsSipSalaryReel}
        durationInFrames={1466}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

