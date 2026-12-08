import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import timelineData from "../../../reel-work/3-ipo-closing-8-dec/timeline.json";
import { AnimatedIvoryBackground, KineticCaptions, WordItem } from "./components/BackgroundAndCaptions";
import {
  DebtJumpMeter,
  DebtRepaymentRing,
  EntityIpoCard,
  FollowTechWithGenzCta,
  HookThreeIpoHero,
  NegativeCashFlowGauge,
  OfsMoneyFlow,
  OneTimeGainSplitBar,
  PriceBandRangeSlider,
  ProfitSurgeBarChart,
  ProfitTrapMagnifier,
  ShotContainer,
  TaxCreditSliceRing,
  ThreeLotSummaryGrid,
  TopBadge,
} from "./components/IpoVisuals";
import { PALETTE } from "./theme";

const T = 6; // 6-frame transition overlap

export const ThreeIpoClosingReel: React.FC = () => {
  const words = timelineData as WordItem[];

  return (
    <AbsoluteFill>
      <AnimatedIvoryBackground />
      <Audio src={staticFile("reels/3-ipo-closing-8-dec/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: 0.00s - 1.80s (54f) */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <ShotContainer>
            <TopBadge text="8 DEC • 3 IPOS CLOSING" bg={PALETTE.crimson} />
            <HookThreeIpoHero />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: 1.80s - 4.20s (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <ShotContainer>
            <TopBadge text="REALITY CHECK" bg={PALETTE.ink} />
            <ProfitTrapMagnifier />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: 4.20s - 5.90s (51f) */}
        <TransitionSeries.Sequence durationInFrames={51 + T}>
          <ShotContainer>
            <TopBadge text="IPO #1" bg={PALETTE.teal} />
            <EntityIpoCard num="01" name="TMC Transformers" sector="Power & Transformers" accent={PALETTE.teal} iconType="transformer" />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: 5.90s - 8.90s (90f) */}
        <TransitionSeries.Sequence durationInFrames={90 + T}>
          <ShotContainer>
            <TopBadge text="TMC TRANSFORMERS • PRICE" bg={PALETTE.teal} />
            <PriceBandRangeSlider low={611} high={642} lot="1 Lot = 23 Shares (₹14,766)" accent={PALETTE.teal} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: 8.90s - 11.50s (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <ShotContainer>
            <TopBadge text="FY26 MUNAFA" bg={PALETTE.teal} />
            <ProfitSurgeBarChart profitCr={95} label="NET PROFIT (FY26)" accent={PALETTE.teal} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: 11.50s - 14.30s (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotContainer>
            <TopBadge text="TMC CATCH #1" bg={PALETTE.crimson} />
            <NegativeCashFlowGauge valueCr={-9.8} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: 14.30s - 17.00s (81f) */}
        <TransitionSeries.Sequence durationInFrames={81 + T}>
          <ShotContainer>
            <TopBadge text="TMC CATCH #2" bg={PALETTE.crimson} />
            <DebtJumpMeter fromCr={20.7} toCr={117} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8: 17.00s - 18.70s (51f) */}
        <TransitionSeries.Sequence durationInFrames={51 + T}>
          <ShotContainer>
            <TopBadge text="IPO #2" bg={PALETTE.amber} color={PALETTE.ink} />
            <EntityIpoCard num="02" name="Travelstack Tech" sector="Corporate Travel (TravelPlus)" accent={PALETTE.amber} iconType="travel" />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: 18.70s - 21.60s (87f) */}
        <TransitionSeries.Sequence durationInFrames={87 + T}>
          <ShotContainer>
            <TopBadge text="TRAVELSTACK • PRICE" bg={PALETTE.amber} color={PALETTE.ink} />
            <PriceBandRangeSlider low={166} high={175} lot="1 Lot = 85 Shares (₹14,875)" accent={PALETTE.amber} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: 21.60s - 24.00s (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <ShotContainer>
            <TopBadge text="PEHLI BAAR MUNAFA" bg={PALETTE.teal} />
            <ProfitSurgeBarChart profitCr={43} label="FY26 PROFIT" accent={PALETTE.teal} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: 24.00s - 26.80s (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotContainer>
            <TopBadge text="TRAVELSTACK CATCH #1" bg={PALETTE.amber} color={PALETTE.ink} />
            <TaxCreditSliceRing />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: 26.80s - 29.00s (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <ShotContainer>
            <TopBadge text="TRAVELSTACK CATCH #2" bg={PALETTE.crimson} />
            <OfsMoneyFlow ofsCr={462} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: 29.00s - 31.00s (60f) */}
        <TransitionSeries.Sequence durationInFrames={60 + T}>
          <ShotContainer>
            <TopBadge text="IPO #3" bg={PALETTE.crimson} />
            <EntityIpoCard num="03" name="Integris Medtech" sector="Medical Devices & Diagnostics" accent={PALETTE.crimson} iconType="medtech" />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14: 31.00s - 33.80s (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotContainer>
            <TopBadge text="INTEGRIS • PRICE" bg={PALETTE.crimson} />
            <PriceBandRangeSlider low={450} high={473} lot="1 Lot = 31 Shares (₹14,663)" accent={PALETTE.crimson} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 15: 33.80s - 38.60s (144f) */}
        <TransitionSeries.Sequence durationInFrames={144 + T}>
          <ShotContainer>
            <TopBadge text="INTEGRIS CATCH #1" bg={PALETTE.crimson} />
            <OneTimeGainSplitBar totalCr={291} oneTimeCr={239} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 16 (AHA PEAK): 38.60s - 42.00s (102f) */}
        <TransitionSeries.Sequence durationInFrames={102 + T}>
          <ShotContainer>
            <TopBadge text="AHA! FRESH ISSUE REALITY" bg={PALETTE.crimson} />
            <DebtRepaymentRing pct={85} />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 17: 42.00s - 47.60s (168f) */}
        <TransitionSeries.Sequence durationInFrames={168 + T}>
          <ShotContainer>
            <TopBadge text="TEENON IPO SUMMARY" bg={PALETTE.ink} />
            <ThreeLotSummaryGrid />
          </ShotContainer>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 18: 47.60s - 55.40s (234f) */}
        <TransitionSeries.Sequence durationInFrames={234}>
          <ShotContainer>
            <TopBadge text="@techwith.genz" bg={PALETTE.teal} />
            <FollowTechWithGenzCta />
          </ShotContainer>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <KineticCaptions words={words} />
    </AbsoluteFill>
  );
};
