import React from "react";
import { OffthreadVideo, staticFile } from "remotion";
import { useTheme } from "../theme/theme";
import { FloatingBadge } from "./FloatingBadge";
import { ReelProps } from "../Reel";
import { RefBackground } from "../theme/refstyle/RefBackground";
import { Handle } from "../theme/refstyle/Handle";
import { INGOT_METALS, REF_COLORS, REF_FONT } from "../theme/refstyle/tokens";

export interface CoverThumbnailProps extends ReelProps {
  customTitle?: string;
  badgeText?: string;
}

export const CoverThumbnail: React.FC<CoverThumbnailProps> = ({
  meta,
  scenes = [],
  customTitle,
  badgeText,
}) => {
  const theme = useTheme();

  const isRefStyle =
    meta?.theme === "refstyle" ||
    scenes.some((s: any) => s?.type === "refstyle");

  if (isRefStyle) {
    const rawHook =
      customTitle ||
      (scenes[0] as any)?.caption?.text ||
      meta?.title ||
      "Sasta dekh ke BUY mat karna!";
    const hasSilverGold = /gold|silver|chandi/i.test(`${meta?.title || ""} ${rawHook}`);
    const firstSticky = ((scenes[0] as any)?.elements || []).find((e: any) => e?.type === "StickyTag")?.text;
    const firstStamp = ((scenes[0] as any)?.elements || []).find((e: any) => e?.type === "Stamp")?.text;
    const topBadgeText =
      (meta as any)?.coverBadge ||
      (meta as any)?.leadIn ||
      (hasSilverGold ? "Sasta dikh raha hai?" : firstSticky || "Wait! Read This");
    const alertBannerText =
      badgeText ||
      (meta as any)?.coverAlert ||
      (hasSilverGold ? "Turant BUY mat karo!" : firstStamp || "Important Investing Rule");
    const footerPillText =
      (meta as any)?.coverFooter ||
      (hasSilverGold ? "3 Real Reasons Explained" : "Rule Explained Simply");
    const coverBroll =
      meta?.broll?.enabled && (scenes[0] as any)?.brollVideo
        ? String((scenes[0] as any).brollVideo).replace(/^\/?public\//, "").replace(/^\//, "")
        : null;
    return (
      <div
        style={{
          position: "relative",
          width: 1080,
          height: 1920,
          backgroundColor: coverBroll ? "#0a0e16" : REF_COLORS.bgMid,
          overflow: "hidden",
          fontFamily: REF_FONT,
        }}
      >
        {coverBroll ? (
          <>
            <OffthreadVideo
              src={staticFile(coverBroll)}
              muted
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(8,12,20,0.56) 0%, rgba(8,12,20,0.42) 45%, rgba(8,12,20,0.78) 100%)",
              }}
            />
          </>
        ) : (
          <RefBackground />
        )}
        <Handle text={meta?.handle || "@techwith.genz"} overVideo={Boolean(coverBroll)} />

        {/* Pastel Highlight Pill */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 340,
            transform: "translate(-50%, -50%) rotate(-2deg)",
            backgroundColor: REF_COLORS.pyellow,
            color: REF_COLORS.ink,
            fontWeight: 800,
            fontSize: 44,
            padding: "22px 46px",
            borderRadius: 16,
            boxShadow: "0 20px 30px rgba(28, 40, 38, 0.24)",
            width: "max-content",
            whiteSpace: "nowrap",
          }}
        >
          {topBadgeText}
        </div>

        {/* Clean Gold + Silver 3D vector ingots OR Warning Emblem */}
        {hasSilverGold ? (
          <>
            <div
              style={{
                position: "absolute",
                left: 310,
                top: 640,
                transform: "translate(-50%, -50%)",
                filter: "drop-shadow(0 20px 24px rgba(28,40,38,0.24))",
              }}
            >
              <svg width={370} height={190} viewBox="0 0 380 195">
                <polygon points="62,12 362,12 316,66 16,66" fill={INGOT_METALS.gold.top} />
                <polygon points="316,66 362,12 372,134 328,186" fill={INGOT_METALS.gold.side} />
                <polygon points="16,66 316,66 328,186 2,186" fill={INGOT_METALS.gold.front} />
                <text x="166" y="140" textAnchor="middle" fontFamily={REF_FONT} fontWeight={800} fontSize={44} fill={INGOT_METALS.gold.text}>GOLD</text>
              </svg>
            </div>
            <div
              style={{
                position: "absolute",
                left: 770,
                top: 640,
                transform: "translate(-50%, -50%)",
                filter: "drop-shadow(0 20px 24px rgba(28,40,38,0.24))",
              }}
            >
              <svg width={370} height={190} viewBox="0 0 380 195">
                <polygon points="62,12 362,12 316,66 16,66" fill={INGOT_METALS.silver.top} />
                <polygon points="316,66 362,12 372,134 328,186" fill={INGOT_METALS.silver.side} />
                <polygon points="16,66 316,66 328,186 2,186" fill={INGOT_METALS.silver.front} />
                <text x="166" y="140" textAnchor="middle" fontFamily={REF_FONT} fontWeight={800} fontSize={44} fill={INGOT_METALS.silver.text}>SILVER</text>
              </svg>
            </div>
          </>
        ) : (meta as any)?.coverHeroTitle ? (
          <div
            style={{
              position: "absolute",
              left: 540,
              top: 635,
              transform: "translate(-50%, -50%) rotate(-1.5deg)",
              backgroundColor: REF_COLORS.navy,
              color: REF_COLORS.pyellow,
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: -2,
              textAlign: "center",
              textTransform: "uppercase",
              padding: "36px 54px",
              borderRadius: 28,
              border: `6px solid ${REF_COLORS.pyellow}`,
              boxShadow: "0 26px 48px rgba(15, 23, 42, 0.34)",
              maxWidth: 940,
              whiteSpace: "pre-line",
            }}
          >
            {(meta as any).coverHeroTitle}
          </div>
        ) : (
          <div
            style={{
              position: "absolute",
              left: 540,
              top: 640,
              transform: "translate(-50%, -50%)",
              fontSize: 280,
              fontWeight: 800,
              color: coverBroll ? REF_COLORS.pyellow : REF_COLORS.navy,
              textShadow: coverBroll ? "0 16px 36px rgba(0, 0, 0, 0.72)" : "none",
            }}
          >
            !
          </div>
        )}

        {/* Red Warning Badge */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 930,
            transform: "translate(-50%, -50%) rotate(1.5deg)",
            backgroundColor: REF_COLORS.red,
            color: REF_COLORS.offwhite,
            fontWeight: 800,
            fontSize: 50,
            padding: "24px 52px",
            borderRadius: 16,
            width: "max-content",
            boxShadow: "0 22px 32px rgba(28, 40, 38, 0.28)",
            whiteSpace: "nowrap",
          }}
        >
          {alertBannerText}
        </div>

        {/* Cream Paper Hook Card */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 1270,
            transform: "translate(-50%, -50%) rotate(-1.2deg)",
            backgroundColor: REF_COLORS.cream,
            borderRadius: 16,
            padding: "38px 54px",
            width: 890,
            boxShadow: "0 24px 36px rgba(28, 40, 38, 0.24)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.24,
              color: REF_COLORS.red,
            }}
          >
            {rawHook}
          </div>
        </div>

        {/* Bottom Green Pill */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 1600,
            transform: "translate(-50%, -50%)",
            backgroundColor: REF_COLORS.pgreen,
            color: REF_COLORS.green,
            fontWeight: 700,
            fontSize: 40,
            padding: "20px 50px",
            borderRadius: 999,
            width: "max-content",
            boxShadow: "0 16px 26px rgba(28, 40, 38, 0.20)",
            whiteSpace: "nowrap",
          }}
        >
          {footerPillText}
        </div>
      </div>
    );
  }

  // Pick top scene headline or meta title as hook
  const rawTitle =
    customTitle ||
    scenes[0]?.headline ||
    meta?.topic ||
    meta?.title ||
    "MUST-HAVE DEV TOOLS";

  // Parse *accent* markers in title
  const parts: Array<{ text: string; isAccent: boolean }> = [];
  const regex = /\*([^*]+)\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(rawTitle)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: rawTitle.slice(lastIndex, match.index), isAccent: false });
    }
    parts.push({ text: match[1], isAccent: true });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < rawTitle.length) {
    parts.push({ text: rawTitle.slice(lastIndex), isAccent: false });
  }

  // Detect featured tech logos from scenes or meta
  const detectedBrands: string[] = [];
  const checkString = `${meta?.topic || ""} ${scenes.map((s) => `${s.headline || ""} ${s.voice || ""}`).join(" ")}`;
  const candidateKeys = [
    "claude", "openai", "python", "docker", "redis", "postgres",
    "react", "typescript", "nextjs", "aws", "kubernetes", "tailwind",
  ];
  for (const key of candidateKeys) {
    if (new RegExp(`\\b${key}\\b`, "i").test(checkString)) {
      if (!detectedBrands.includes(key)) {
        detectedBrands.push(key);
      }
    }
  }

  const isFinance =
    /ipo|stock|market|share|gmp|rental|warehouse|power|coal|gain|nifty|bse|nse|crypto|invest|trade|money|crore|capital/i.test(
      checkString
    );

  const primaryBrand = detectedBrands[0] || "claude";
  const secondaryBrand = detectedBrands[1] || "python";
  const tertiaryBrand = detectedBrands[2] || "redis";

  const bannerBadge =
    badgeText ||
    meta?.leadIn ||
    (isFinance
      ? "📈 SHARE MARKET & IPO X-RAY • 2026"
      : meta?.topic
        ? "🔥 VIRAL TECH REEL"
        : "⚡ PRO DEV GUIDE");

  const subBenefit =
    scenes[0]?.sub ||
    meta?.topic ||
    (isFinance
      ? "Full Financial Mechanism Breakdown & Reality Check"
      : "Supercharge Your Coding Speed in 2026");

  return (
    <div
      style={{
        position: "relative",
        width: 1080,
        height: 1920,
        backgroundColor: "#090d16",
        color: "#ffffff",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: theme.typography.headline,
      }}
    >
      {/* 1. Background Grid & High-Tech Glow Orbs */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(56, 189, 248, 0.05) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1.5px, transparent 1.5px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      {/* Cyberpunk Radial Glow behind center */}
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(99, 102, 241, 0.15) 45%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* 2. Top Banner Header (Above Instagram 1:1 grid crop) */}
      <div
        style={{
          paddingTop: 140,
          paddingLeft: 60,
          paddingRight: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(30, 41, 59, 0.8)",
            border: "1.5px solid rgba(56, 189, 248, 0.4)",
            borderRadius: 999,
            padding: "10px 24px",
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "#38bdf8",
            boxShadow: "0 0 20px rgba(56, 189, 248, 0.25)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#22c55e",
              boxShadow: "0 0 10px #22c55e",
            }}
          />
          {bannerBadge}
        </div>

        <div
          style={{
            fontFamily: theme.typography.mono,
            fontSize: 22,
            fontWeight: 700,
            color: "#94a3b8",
            letterSpacing: "0.05em",
          }}
        >
          4K // 60 FPS
        </div>
      </div>

      {/* 3. Instagram 1:1 Grid Center Stage (Y: 420px to 1500px) */}
      {/* This area is 100% visible in Instagram's profile square thumbnail! */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
          zIndex: 10,
          textAlign: "center",
          marginTop: -40,
        }}
      >
        {/* Floating Badges Cluster: Financial or Tech */}
        {isFinance ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              marginBottom: 36,
            }}
          >
            {/* Left Financial Badge */}
            <div
              style={{
                background: "rgba(15, 23, 42, 0.92)",
                border: "2px solid rgba(56, 189, 248, 0.6)",
                borderRadius: 20,
                padding: "14px 24px",
                boxShadow: "0 10px 30px rgba(56, 189, 248, 0.25)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transform: "scale(0.92)",
              }}
            >
              <span style={{ fontSize: 26 }}>📊</span>
              <span style={{ fontSize: 20, fontWeight: 900, color: "#38bdf8", marginTop: 4 }}>
                ANALYSIS
              </span>
              <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.05em" }}>
                DEEP DIVE
              </span>
            </div>

            {/* Center Hero Badge (Big) */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(15, 23, 42, 0.95))",
                border: "3px solid #f59e0b",
                borderRadius: 24,
                padding: "18px 32px",
                boxShadow: "0 14px 45px rgba(245, 158, 11, 0.45)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transform: "scale(1.1)",
              }}
            >
              <span style={{ fontSize: 32 }}>⚠️</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: "#fbbf24", marginTop: 4 }}>
                REALITY CHECK
              </span>
              <span style={{ fontSize: 13, color: "#fef08a", fontWeight: 800, letterSpacing: "0.08em" }}>
                CAPITAL TRAP?
              </span>
            </div>

            {/* Right Financial Badge */}
            <div
              style={{
                background: "rgba(15, 23, 42, 0.92)",
                border: "2px solid rgba(239, 68, 68, 0.6)",
                borderRadius: 20,
                padding: "14px 24px",
                boxShadow: "0 10px 30px rgba(239, 68, 68, 0.25)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transform: "scale(0.92)",
              }}
            >
              <span style={{ fontSize: 26 }}>🛡️</span>
              <span style={{ fontSize: 20, fontWeight: 900, color: "#ef4444", marginTop: 4 }}>
                SME RULE
              </span>
              <span style={{ fontSize: 12, color: "#fca5a5", fontWeight: 700, letterSpacing: "0.05em" }}>
                STRICT AVOID
              </span>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              marginBottom: 36,
            }}
          >
            {/* Secondary Left Brand */}
            <div style={{ transform: "scale(0.85) translateY(12px)" }}>
              <FloatingBadge icon={secondaryBrand} forceEntrance={true} size={76} />
            </div>

            {/* Hero Center Brand (Big) */}
            <div style={{ transform: "scale(1.15) translateY(-8px)" }}>
              <FloatingBadge icon={primaryBrand} forceEntrance={true} size={110} />
            </div>

            {/* Tertiary Right Brand */}
            <div style={{ transform: "scale(0.85) translateY(12px)" }}>
              <FloatingBadge icon={tertiaryBrand} forceEntrance={true} size={76} />
            </div>
          </div>
        )}

        {/* Catchy Pill Hook */}
        <div
          style={{
            backgroundColor: "#f59e0b",
            color: "#0f172a",
            padding: "8px 24px",
            borderRadius: 8,
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: "0.08em",
            marginBottom: 20,
            boxShadow: "0 8px 30px rgba(245, 158, 11, 0.45)",
            textTransform: "uppercase",
          }}
        >
          ⚡ STOP SCROLLING ⚡
        </div>

        {/* Massive Hook Headline with Dual Glow */}
        <h1
          style={{
            fontSize: 92,
            lineHeight: 1.04,
            fontWeight: 900,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            margin: 0,
            padding: 0,
            textShadow: "0 10px 40px rgba(0, 0, 0, 0.9)",
            maxWidth: 960,
          }}
        >
          {parts.map((p, i) => (
            <span
              key={i}
              style={{
                color: p.isAccent ? "#38bdf8" : "#ffffff",
                textShadow: p.isAccent
                  ? "0 0 35px rgba(56, 189, 248, 0.6), 0 0 70px rgba(56, 189, 248, 0.3)"
                  : "0 10px 30px rgba(0,0,0,0.8)",
              }}
            >
              {p.text}
            </span>
          ))}
        </h1>

        {/* Sub-label benefit */}
        <p
          style={{
            fontFamily: theme.typography.ui,
            fontSize: 32,
            fontWeight: 700,
            color: "#cbd5e1",
            marginTop: 24,
            maxWidth: 820,
            lineHeight: 1.3,
            textShadow: "0 4px 15px rgba(0, 0, 0, 0.8)",
          }}
        >
          {subBenefit}
        </p>
      </div>

      {/* 4. Bottom Footer (Channel branding + Save reminder) */}
      <div
        style={{
          paddingBottom: 160,
          paddingLeft: 60,
          paddingRight: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        {/* Creator Handle Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            padding: "12px 28px",
            borderRadius: 999,
            boxShadow: "0 10px 30px rgba(37, 99, 235, 0.4)",
          }}
        >
          <span style={{ fontSize: 24 }}>🚀</span>
          <span
            style={{
              fontFamily: theme.typography.mono,
              fontSize: 24,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "0.04em",
            }}
          >
            {meta?.handle || "@_crackwithcode"}
          </span>
        </div>

        {/* Save / Bookmark CTA */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            padding: "12px 24px",
            borderRadius: 999,
            fontSize: 20,
            fontWeight: 800,
            color: "#f8fafc",
            letterSpacing: "0.05em",
          }}
        >
          <span>🔖</span>
          <span>SAVE FOR LATER</span>
        </div>
      </div>
    </div>
  );
};
