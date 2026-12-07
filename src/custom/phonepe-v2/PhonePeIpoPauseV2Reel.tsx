import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { BackgroundCanvas } from "./BackgroundCanvas";
import { KineticCaptions } from "./KineticCaptions";
import { HookHeadlineBanner } from "./components/HookHeadlineBanner";
import { UpiTerminalCard } from "./components/UpiTerminalCard";
import { PaymentPulseRing } from "./components/PaymentPulseRing";
import { TapToPayBadge } from "./components/TapToPayBadge";
import { IpoFilingTicket } from "./components/IpoFilingTicket";
import { SebiSealEmblem } from "./components/SebiSealEmblem";
import { ApprovedStampSlam } from "./components/ApprovedStampSlam";
import { GreenCheckBurst } from "./components/GreenCheckBurst";
import { FreezeFrameOverlay } from "./components/FreezeFrameOverlay";
import { PhonePeBrandCard } from "./components/PhonePeBrandCard";
import { CuriosityQuestionBurst } from "./components/CuriosityQuestionBurst";
import { PauseButtonSlam } from "./components/PauseButtonSlam";
import { TruthBannerTag } from "./components/TruthBannerTag";
import { SparkleAccent } from "./components/SparkleAccent";
import { DonutShareRing } from "./components/DonutShareRing";
import { HundredPercentCounter } from "./components/HundredPercentCounter";
import { OfsVsFreshMeter } from "./components/OfsVsFreshMeter";
import { ZeroFreshBadge } from "./components/ZeroFreshBadge";
import { StakeSliceTag } from "./components/StakeSliceTag";
import { WalmartInvestorCard } from "./components/WalmartInvestorCard";
import { MicrosoftInvestorCard } from "./components/MicrosoftInvestorCard";
import { ConnectorArrow } from "./components/ConnectorArrow";
import { TigerGlobalCard } from "./components/TigerGlobalCard";
import { InvestorCountPill } from "./components/InvestorCountPill";
import { MidpointFlash } from "./components/MidpointFlash";
import { CashOutFlowChain } from "./components/CashOutFlowChain";
import { RupeeCoinStream } from "./components/RupeeCoinStream";
import { StakeExitBar } from "./components/StakeExitBar";
import { RedWaveTag } from "./components/RedWaveTag";
import { MarketAlertPulse } from "./components/MarketAlertPulse";
import { VolatilityJaggedChart } from "./components/VolatilityJaggedChart";
import { VolatilityGauge } from "./components/VolatilityGauge";
import { TimingTag } from "./components/TimingTag";
import { PauseLockShield } from "./components/PauseLockShield";
import { ValuationNeedleMeter } from "./components/ValuationNeedleMeter";
import { AhaBurstRing } from "./components/AhaBurstRing";
import { ValuationPriceTag } from "./components/ValuationPriceTag";
import { TargetBullseye } from "./components/TargetBullseye";
import { FairValueBar } from "./components/FairValueBar";
import { RatioPill } from "./components/RatioPill";
import { BillionDollarPillars } from "./components/BillionDollarPillars";
import { GiantCrownBadge } from "./components/GiantCrownBadge";
import { TimingHourglassDial } from "./components/TimingHourglassDial";
import { PatienceProgressBar } from "./components/PatienceProgressBar";
import { RetailShieldCard } from "./components/RetailShieldCard";
import { IpoChecklistPill } from "./components/IpoChecklistPill";
import { DontRushStamp } from "./components/DontRushStamp";
import { CautionArrow } from "./components/CautionArrow";
import { ShareFriendBurst } from "./components/ShareFriendBurst";
import { TechWithGenZFollow } from "./components/TechWithGenZFollow";
import { AnimatedCursorClick } from "./components/AnimatedCursorClick";
import { DisclaimerStrip } from "./components/DisclaimerStrip";
import { LoopBackRing } from "./components/LoopBackRing";

export const PhonePeIpoPauseV2Reel: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile("reels/phonepe-ipo-pause/voice.mp3")} />
      <BackgroundCanvas />
      <TransitionSeries>
        
        <TransitionSeries.Sequence durationInFrames={77}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <HookHeadlineBanner sceneStartFrame={0} />
            <UpiTerminalCard sceneStartFrame={0} />
            <PaymentPulseRing sceneStartFrame={0} />
            <TapToPayBadge sceneStartFrame={0} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={92}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <IpoFilingTicket sceneStartFrame={69} />
            <SebiSealEmblem sceneStartFrame={69} />
            <ApprovedStampSlam sceneStartFrame={69} />
            <GreenCheckBurst sceneStartFrame={69} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top" })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={74}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <FreezeFrameOverlay sceneStartFrame={153} />
            <PhonePeBrandCard sceneStartFrame={153} />
            <CuriosityQuestionBurst sceneStartFrame={153} />
            <PauseButtonSlam sceneStartFrame={153} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={80}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <TruthBannerTag sceneStartFrame={219} />
            <SparkleAccent sceneStartFrame={219} />
            <DonutShareRing sceneStartFrame={219} />
            <HundredPercentCounter sceneStartFrame={219} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1080, height: 1920 })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={71}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <OfsVsFreshMeter sceneStartFrame={291} />
            <ZeroFreshBadge sceneStartFrame={291} />
            <StakeSliceTag sceneStartFrame={291} />
            <WalmartInvestorCard sceneStartFrame={291} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={65}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <MicrosoftInvestorCard sceneStartFrame={354} />
            <ConnectorArrow sceneStartFrame={354} />
            <TigerGlobalCard sceneStartFrame={354} />
            <InvestorCountPill sceneStartFrame={354} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top" })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={92}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <MidpointFlash sceneStartFrame={411} />
            <CashOutFlowChain sceneStartFrame={411} />
            <RupeeCoinStream sceneStartFrame={411} />
            <StakeExitBar sceneStartFrame={411} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={71}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <RedWaveTag sceneStartFrame={495} />
            <MarketAlertPulse sceneStartFrame={495} />
            <VolatilityJaggedChart sceneStartFrame={495} />
            <VolatilityGauge sceneStartFrame={495} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1080, height: 1920 })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={101}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <TimingTag sceneStartFrame={558} />
            <PauseLockShield sceneStartFrame={558} />
            <ValuationNeedleMeter sceneStartFrame={558} />
            <AhaBurstRing sceneStartFrame={558} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={80}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <ValuationPriceTag sceneStartFrame={651} />
            <TargetBullseye sceneStartFrame={651} />
            <FairValueBar sceneStartFrame={651} />
            <RatioPill sceneStartFrame={651} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top" })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={101}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <BillionDollarPillars sceneStartFrame={723} />
            <GiantCrownBadge sceneStartFrame={723} />
            <TimingHourglassDial sceneStartFrame={723} />
            <PatienceProgressBar sceneStartFrame={723} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={68}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <RetailShieldCard sceneStartFrame={816} />
            <IpoChecklistPill sceneStartFrame={816} />
            <DontRushStamp sceneStartFrame={816} />
            <CautionArrow sceneStartFrame={816} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1080, height: 1920 })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        <TransitionSeries.Sequence durationInFrames={138}>
          <AbsoluteFill
            style={{
              padding: "100px 40px 480px 40px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-between",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <ShareFriendBurst sceneStartFrame={876} />
            <TechWithGenZFollow sceneStartFrame={876} />
            <AnimatedCursorClick sceneStartFrame={876} />
            <DisclaimerStrip sceneStartFrame={876} />
            <LoopBackRing sceneStartFrame={876} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <KineticCaptions />
    </AbsoluteFill>
  );
};
