import React from "react";
import { interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RefBackground } from "./RefBackground";
import { Handle } from "./Handle";
import { CaptionCard } from "./CaptionCard";
import { StickyTag } from "./StickyTag";
import { Ingot } from "./Ingot";
import { WarningSign } from "./WarningSign";
import { Stamp } from "./Stamp";
import { HeroGlyph } from "./HeroGlyph";
import { Arrow } from "./Arrow";
import { Icon } from "./Icon";
import { Coin, CoinFlow } from "./CoinFlow";
import { PriceCard } from "./PriceCard";
import { ChartCard } from "./ChartCard";
import { LineChart } from "./LineChart";
import { CompareRows } from "./CompareRows";
import { FollowButton } from "./FollowButton";
import { Cursor } from "./Cursor";
import { PieBar3D } from "./PieBar3D";
import { GaugeMeter } from "./GaugeMeter";
import { OrderBookTower } from "./OrderBookTower";
import { ClientGrid } from "./ClientGrid";
import { MarginLadder } from "./MarginLadder";
import { ConcentrationBar } from "./ConcentrationBar";
import { PharmaMoatCard } from "./PharmaMoatCard";
import { MetricTrioCard } from "./MetricTrioCard";
import { NetworkGearCard } from "./NetworkGearCard";
import { RivalryRiskBoard } from "./RivalryRiskBoard";
import { TinCanSupplyChainCard } from "./TinCanSupplyChainCard";
import { MarginClientRiskCard } from "./MarginClientRiskCard";
import { ProfitMultiplierCard } from "./ProfitMultiplierCard";
import { SingleClientTrapCard } from "./SingleClientTrapCard";
import { FreshIssueSplitCard } from "./FreshIssueSplitCard";
import { YellowFlagMetalCard } from "./YellowFlagMetalCard";
import { RocketExpectationCard } from "./RocketExpectationCard";
import { MarginSqueezeCurveCard } from "./MarginSqueezeCurveCard";
import { OfsRuleBreakerCard } from "./OfsRuleBreakerCard";
import { SmeLotJumpCard } from "./SmeLotJumpCard";
import { CookingOilBrandsCard } from "./CookingOilBrandsCard";
import { RevenueVsProfitTrapCard } from "./RevenueVsProfitTrapCard";
import { CrudeGmpRiskCard } from "./CrudeGmpRiskCard";
import { SceneImage } from "./SceneImage";
import { SceneVideo } from "./SceneVideo";
import { BigNumber } from "./BigNumber";
import { OfsSplitCard } from "./OfsSplitCard";
import { ChecklistCard } from "./ChecklistCard";
import { StateOriginCard } from "./StateOriginCard";
import { REF_SLOTS } from "./tokens";

export interface RefElementData {
  type: string;
  startSec?: number;
  endSec?: number;
  at?: { word?: string; nth?: number; offset?: number; rel?: number };
  [key: string]: any;
}

export interface RefCaptionData {
  text: string;
  tone?: string;
  tilt?: number;
  startSec?: number;
  endSec?: number;
  y?: number;
}

export interface RefSceneRendererProps {
  scene: {
    id: string;
    startSec?: number;
    endSec?: number;
    caption?: RefCaptionData;
    caption2?: RefCaptionData;
    captions?: RefCaptionData[];
    elements?: RefElementData[];
    brollVideo?: string;
  };
  sceneIndex: number;
  durationInFrames: number;
  handle?: string;
  brollEnabled?: boolean;
  overlayOpacity?: number;
}

function renderRefElement(
  el: RefElementData,
  idx: number,
  sceneStart: number,
  sceneEnd: number,
  handle: string
): React.ReactNode {
  const s = typeof el.startSec === "number" ? el.startSec : sceneStart + idx * 0.35;
  const e = typeof el.endSec === "number" ? el.endSec : sceneEnd;

  switch (el.type) {
    case "Ingot":
      return (
        <Ingot
          key={idx}
          metal={el.metal || "gold"}
          label={el.label}
          customColors={el.customColors}
          x={el.x ?? 0.5}
          y={el.y ?? 0.34}
          startSec={s}
          endSec={e}
          scaleFactor={el.scaleFactor}
        />
      );
    case "StickyTag":
      return (
        <StickyTag
          key={idx}
          text={el.text || ""}
          fill={el.fill || "cream"}
          color={el.color || "ink"}
          x={el.x ?? 0.5}
          y={el.y ?? 0.3}
          startSec={s}
          endSec={e}
          tilt={el.tilt ?? (idx % 2 === 0 ? -2 : 2)}
          size={el.size ?? 46}
        />
      );
    case "WarningSign":
      return (
        <WarningSign
          key={idx}
          x={el.x ?? 0.5}
          y={el.y ?? 0.48}
          startSec={s}
          endSec={e}
          size={el.size}
          text={el.text}
        />
      );
    case "Stamp":
      return (
        <Stamp
          key={idx}
          text={el.text || "ALERT"}
          x={el.x ?? 0.5}
          y={el.y ?? 0.48}
          startSec={s}
          endSec={e}
          tilt={el.tilt ?? 5}
          color={el.color || "red"}
          size={el.size}
        />
      );
    case "HeroGlyph":
      return (
        <HeroGlyph
          key={idx}
          glyph={el.glyph}
          text={el.text}
          color={el.color || "navy"}
          x={el.x ?? 0.5}
          y={el.y ?? 0.34}
          startSec={s}
          endSec={e}
          size={el.size}
        />
      );
    case "Arrow":
      return (
        <Arrow
          key={idx}
          dir={el.dir || "right"}
          color={el.color || "orange"}
          x={el.x ?? 0.5}
          y={el.y ?? 0.47}
          startSec={s}
          endSec={e}
          size={el.size}
        />
      );
    case "Icon":
      return (
        <Icon
          key={idx}
          kind={el.kind || "check"}
          x={el.x ?? 0.5}
          y={el.y ?? 0.3}
          startSec={s}
          endSec={e}
          size={el.size}
        />
      );
    case "Coin":
      return (
        <Coin
          key={idx}
          symbol={el.symbol}
          variant={el.variant}
          x={el.x ?? 0.5}
          y={el.y ?? 0.35}
          startSec={s}
          endSec={e}
          size={el.size}
        />
      );
    case "CoinFlow":
      return (
        <CoinFlow
          key={idx}
          from={el.from}
          to={el.to}
          fromSymbol={el.fromSymbol}
          toSymbol={el.toSymbol}
          startSec={s}
          endSec={e}
          y={el.y ?? 0.35}
          coinSize={el.coinSize}
        />
      );
    case "PriceCard":
      return (
        <PriceCard
          key={idx}
          label={el.label || "PRICE"}
          oldValue={el.oldValue}
          newValue={el.newValue}
          old={el.old}
          new={el.new}
          unit={el.unit}
          currency={el.currency}
          decimals={el.decimals}
          x={el.x ?? 0.5}
          y={el.y ?? 0.25}
          startSec={s}
          endSec={e}
          countDur={el.countDur ?? 2.0}
        />
      );
    case "ChartCard":
      return (
        <ChartCard
          key={idx}
          x={el.x ?? 0.5}
          y={el.y ?? 0.32}
          w={el.w}
          h={el.h}
          badge={el.badge}
          startSec={s}
          endSec={e}
        />
      );
    case "LineChart":
      return (
        <LineChart
          key={idx}
          points={el.points || []}
          x={el.x ?? 0.5}
          y={el.y ?? 0.32}
          w={el.w}
          h={el.h}
          color={el.color || "red"}
          startSec={s}
          endSec={e}
          drawDur={el.drawDur ?? el.dur ?? 2.0}
          dots={el.dots || []}
        />
      );
    case "CompareRows":
      return (
        <CompareRows
          key={idx}
          rows={el.rows || []}
          x={el.x}
          y={el.y}
          rowGap={el.rowGap}
          startSec={s}
          endSec={e}
        />
      );
    case "FollowButton":
      return (
        <FollowButton
          key={idx}
          handle={el.handle || handle}
          x={el.x ?? 0.5}
          y={el.y ?? 0.6}
          startSec={s}
          endSec={e}
          switchAt={el.switchAt}
        />
      );
    case "Cursor":
      return (
        <Cursor
          key={idx}
          path={el.path}
          clickAt={el.clickAt}
          startSec={s}
          endSec={e}
        />
      );
    case "PieBar3D":
      return (
        <PieBar3D
          key={idx}
          data={el.data || []}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "GaugeMeter":
      return (
        <GaugeMeter
          key={idx}
          label={el.label}
          value={el.value}
          max={el.max}
          suffix={el.suffix}
          prefix={el.prefix}
          sublabel={el.sublabel}
          color={el.color}
          decimals={el.decimals}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "OrderBookTower":
      return (
        <OrderBookTower
          key={idx}
          leftLabel={el.leftLabel}
          leftValue={el.leftValue}
          rightLabel={el.rightLabel}
          rightValue={el.rightValue}
          multiplierLabel={el.multiplierLabel}
          leftColor={el.leftColor}
          rightColor={el.rightColor}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "ClientGrid":
      return (
        <ClientGrid
          key={idx}
          clients={el.clients || []}
          repeatPct={el.repeatPct}
          repeatLabel={el.repeatLabel}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "MarginLadder":
      return (
        <MarginLadder
          key={idx}
          title={el.title}
          steps={el.steps || []}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "ConcentrationBar":
      return (
        <ConcentrationBar
          key={idx}
          title={el.title}
          primaryLabel={el.primaryLabel}
          primaryPct={el.primaryPct}
          secondaryLabel={el.secondaryLabel}
          color={el.color}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "PharmaMoatCard":
      return (
        <PharmaMoatCard
          key={idx}
          title={el.title}
          badge={el.badge}
          items={el.items}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "MetricTrioCard":
      return (
        <MetricTrioCard
          key={idx}
          title={el.title}
          pods={el.pods || []}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "NetworkGearCard":
      return (
        <NetworkGearCard
          key={idx}
          title={el.title}
          badge={el.badge}
          items={el.items}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "RivalryRiskBoard":
      return (
        <RivalryRiskBoard
          key={idx}
          title={el.title}
          challenger={el.challenger}
          rivals={el.rivals}
          chipLabel={el.chipLabel}
          chipStatus={el.chipStatus}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "TinCanSupplyChainCard":
      return (
        <TinCanSupplyChainCard
          key={idx}
          title={el.title}
          badge={el.badge}
          supplierLabel={el.supplierLabel}
          productLabel={el.productLabel}
          profitLabel={el.profitLabel}
          profitSub={el.profitSub}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "MarginClientRiskCard":
      return (
        <MarginClientRiskCard
          key={idx}
          title={el.title}
          marginPct={el.marginPct}
          clientPct={el.clientPct}
          topClientsCount={el.topClientsCount}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "ProfitMultiplierCard":
      return (
        <ProfitMultiplierCard
          key={idx}
          title={el.title}
          badge={el.badge}
          startVal={el.startVal}
          endVal={el.endVal}
          multiplierText={el.multiplierText}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "SingleClientTrapCard":
      return (
        <SingleClientTrapCard
          key={idx}
          title={el.title}
          clientName={el.clientName}
          minPct={el.minPct}
          maxPct={el.maxPct}
          warningText={el.warningText}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "FreshIssueSplitCard":
      return (
        <FreshIssueSplitCard
          key={idx}
          title={el.title}
          issueSizeCr={el.issueSizeCr}
          freshLabel={el.freshLabel}
          ofsLabel={el.ofsLabel}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "YellowFlagMetalCard":
      return (
        <YellowFlagMetalCard
          key={idx}
          title={el.title}
          sectorPct={el.sectorPct}
          sectorLabel={el.sectorLabel}
          marginPct={el.marginPct}
          marginLabel={el.marginLabel}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "RocketExpectationCard":
      return (
        <RocketExpectationCard
          key={idx}
          backer={el.backer}
          company={el.company}
          expectText={el.expectText}
          verdictText={el.verdictText}
          verdictAt={el.verdictAt}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "MarginSqueezeCurveCard":
      return (
        <MarginSqueezeCurveCard
          key={idx}
          title={el.title}
          salesText={el.salesText}
          fromPct={el.fromPct}
          toPct={el.toPct}
          bottomText={el.bottomText}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "OfsRuleBreakerCard":
      return (
        <OfsRuleBreakerCard
          key={idx}
          ruleLabel={el.ruleLabel}
          ruleText={el.ruleText}
          breakerLabel={el.breakerLabel}
          breakerText={el.breakerText}
          brokeAt={el.brokeAt}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "SmeLotJumpCard":
      return (
        <SmeLotJumpCard
          key={idx}
          title={el.title}
          retailAmount={el.retailAmount}
          smePrice={el.smePrice}
          smeShares={el.smeShares}
          smeTotal={el.smeTotal}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "CookingOilBrandsCard":
      return (
        <CookingOilBrandsCard
          key={idx}
          title={el.title}
          badge={el.badge}
          brand1={el.brand1}
          brand1Sub={el.brand1Sub}
          brand2={el.brand2}
          brand2Sub={el.brand2Sub}
          region={el.region}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "RevenueVsProfitTrapCard":
      return (
        <RevenueVsProfitTrapCard
          key={idx}
          title={el.title}
          revenueCr={el.revenueCr}
          profitCr={el.profitCr}
          marginPct={el.marginPct}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "CrudeGmpRiskCard":
      return (
        <CrudeGmpRiskCard
          key={idx}
          title={el.title}
          gmpLabel={el.gmpLabel}
          gmpStatus={el.gmpStatus}
          crudeLabel={el.crudeLabel}
          crudeStatus={el.crudeStatus}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "BigNumber":
      return (
        <BigNumber
          key={idx}
          value={el.value ?? 0}
          prefix={el.prefix}
          suffix={el.suffix}
          decimals={el.decimals}
          from={el.from}
          label={el.label}
          color={el.color}
          size={el.size}
          countDur={el.countDur}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "OfsSplitCard":
      return (
        <OfsSplitCard
          key={idx}
          title={el.title}
          ofsPct={el.ofsPct}
          freshPct={el.freshPct}
          ofsValue={el.ofsValue}
          freshValue={el.freshValue}
          ofsLabel={el.ofsLabel}
          freshLabel={el.freshLabel}
          stripText={el.stripText}
          stripAt={el.stripAt}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "ChecklistCard":
      return (
        <ChecklistCard key={idx} rows={el.rows || []} x={el.x} y={el.y} startSec={s} endSec={e} />
      );
    case "StateOriginCard":
      return (
        <StateOriginCard
          key={idx}
          stateName={el.stateName || ""}
          originTag={el.originTag}
          root1={el.root1 || ""}
          sub1={el.sub1}
          root2={el.root2 || ""}
          sub2={el.sub2}
          meaning={el.meaning || ""}
          tone={el.tone}
          iconKind={el.iconKind}
          x={el.x}
          y={el.y}
          startSec={s}
          endSec={e}
        />
      );
    case "SceneImage":
      return (
        <SceneImage
          key={idx}
          src={el.src || ""}
          x={el.x ?? 0.5}
          y={el.y ?? 0.36}
          width={el.width ?? 400}
          height={el.height ?? 280}
          startSec={s}
          endSec={e}
          tilt={el.tilt ?? 0}
          radius={el.radius ?? 22}
          fit={el.fit ?? "cover"}
          shadow={el.shadow}
          border={el.border}
          zIndex={el.zIndex}
        />
      );
    case "SceneVideo":
      return (
        <SceneVideo
          key={idx}
          src={el.src || ""}
          x={el.x ?? 0.5}
          y={el.y ?? 0.5}
          width={el.width ?? 360}
          height={el.height ?? 560}
          startSec={s}
          endSec={e}
          tilt={el.tilt ?? -1.5}
          radius={el.radius ?? 24}
          fit={el.fit ?? "cover"}
          shadow={el.shadow}
          border={el.border}
          zIndex={el.zIndex}
          badge={el.badge}
        />
      );
    default:
      return null;
  }
}

/**
 * Renders one Reference-Style scene cleanly in Remotion local Sequence frame coordinates.
 * Converts absolute resolved seconds relative to `scene.startSec` so `<Sequence from=...>` timing stays exact.
 */
export const RefSceneRenderer: React.FC<RefSceneRendererProps> = ({
  scene,
  sceneIndex,
  durationInFrames,
  handle = "@techwith.genz",
  brollEnabled = false,
  overlayOpacity,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absStart = scene.startSec ?? 0;
  const localEnd = durationInFrames / fps;
  const cleanBrollPath =
    brollEnabled && scene.brollVideo
      ? scene.brollVideo.replace(/^\/?public\//, "").replace(/^\//, "")
      : null;
  const brollScale = interpolate(frame, [0, Math.max(durationInFrames, 1)], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });
  const midShade = overlayOpacity ?? 0.42;

  const normalizeEl = (el: RefElementData): RefElementData => {
    const hasAbsStart = typeof el.startSec === "number";
    const localStart = hasAbsStart ? Math.max(0, el.startSec! - absStart) : undefined;
    const localElEnd =
      typeof el.endSec === "number" ? Math.max(0.2, el.endSec - absStart) : localEnd;
    const localSwitchAt =
      typeof el.switchAt === "number"
        ? el.switchAt >= absStart
          ? Math.max(0, el.switchAt - absStart)
          : el.switchAt
        : undefined;
    const localClickAt =
      typeof el.clickAt === "number"
        ? el.clickAt >= absStart
          ? Math.max(0, el.clickAt - absStart)
          : el.clickAt
        : undefined;
    const localVerdictAt =
      typeof el.verdictAt === "number"
        ? el.verdictAt >= absStart
          ? Math.max(0, el.verdictAt - absStart)
          : el.verdictAt
        : undefined;
    const slotY =
      el.y === undefined && typeof el.slot === "string" && el.slot in REF_SLOTS
        ? REF_SLOTS[el.slot as keyof typeof REF_SLOTS]
        : undefined;
    return {
      ...el,
      ...(slotY !== undefined ? { y: slotY } : {}),
      startSec: localStart,
      endSec: localElEnd,
      ...(localSwitchAt !== undefined ? { switchAt: localSwitchAt } : {}),
      ...(localClickAt !== undefined ? { clickAt: localClickAt } : {}),
      ...(localVerdictAt !== undefined ? { verdictAt: localVerdictAt } : {}),
    };
  };

  // Normalize captions (1 standard per scene, or 2 sequential on CTA scene)
  const capList: RefCaptionData[] = [];
  if (Array.isArray(scene.captions) && scene.captions.length > 0) {
    capList.push(...scene.captions);
  } else {
    if (scene.caption) capList.push(scene.caption);
    if (scene.caption2) capList.push(scene.caption2);
  }

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: cleanBrollPath ? "#0a0e16" : undefined }}>
      {cleanBrollPath ? (
        <>
          <OffthreadVideo
            src={staticFile(cleanBrollPath)}
            muted
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${brollScale})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, rgba(8,12,20,${Math.min(midShade + 0.14, 0.85)}) 0%, rgba(8,12,20,${midShade}) 45%, rgba(8,12,20,${Math.min(midShade + 0.28, 0.9)}) 100%)`,
              pointerEvents: "none",
            }}
          />
        </>
      ) : (
        <RefBackground />
      )}
      <Handle text={handle} overVideo={Boolean(cleanBrollPath)} />

      {(scene.elements || []).length > 0 && (() => {
        const localFrame = frame;
        const camPush = interpolate(localFrame, [0, Math.max(1, durationInFrames)], [1.0, 1.05], { extrapolateRight: "clamp" });
        const isRedFlag =
          scene.caption?.tone === "red" ||
          (scene.elements || []).some((e) => e.type === "WarningSign");
        const shakeX = isRedFlag && localFrame < 14 ? Math.sin(localFrame * 2.2) * (14 - localFrame) * 0.7 : 0;
        const shakeY = isRedFlag && localFrame < 14 ? Math.cos(localFrame * 2.7) * (14 - localFrame) * 0.45 : 0;
        return (
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${camPush}) translate(${shakeX}px, ${shakeY}px)`,
              transformOrigin: "center center",
            }}
          >
            {(scene.elements || []).map((rawEl, idx) =>
              renderRefElement(normalizeEl(rawEl), idx, 0, localEnd, handle)
            )}
          </div>
        );
      })()}

      {capList.map((cap, idx) => {
        const defaultTilt = (sceneIndex + idx) % 2 === 0 ? -1.2 : 1.0;
        let cStart = 0;
        let cEnd = localEnd;
        if (typeof cap.startSec === "number") {
          cStart = Math.max(0, cap.startSec - absStart);
        } else if (capList.length > 1) {
          const split = localEnd * 0.5;
          cStart = idx === 0 ? 0 : split;
        }
        if (typeof cap.endSec === "number") {
          cEnd = Math.max(cStart + 0.3, cap.endSec - absStart);
        } else if (capList.length > 1 && idx === 0) {
          cEnd = localEnd * 0.5;
        }
        return (
          <CaptionCard
            key={idx}
            text={cap.text}
            tone={cap.tone || "ink"}
            tilt={cap.tilt ?? defaultTilt}
            startSec={cStart}
            endSec={cEnd}
            y={cap.y}
          />
        );
      })}
    </div>
  );
};
