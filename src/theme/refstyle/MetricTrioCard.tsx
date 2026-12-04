import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface MetricPod {
  value: string;
  label: string;
  sub?: string;
  color?: string;
  fill?: string;
}

export interface MetricTrioCardProps {
  title?: string;
  pods: MetricPod[];
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const MetricTrioCard: React.FC<MetricTrioCardProps> = ({
  title = "FINANCIAL BEAST",
  pods = [],
  x = 0.5,
  y = 0.37,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec || !pods || pods.length === 0) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 890,
        height: 360,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "24px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 38, color: REF_COLORS.ink, textAlign: "center" }}>
        {title}
      </div>

      <div style={{ display: "flex", gap: 18 }}>
        {pods.map((p, idx) => {
          const textColor = resolveRefColor(p.color, REF_COLORS.green);
          const bg = resolveRefColor(p.fill, "#EFECE0");
          const podDelay = startSec + idx * 0.35;
          const podPop = popIn(frame, fps, podDelay, 0.35);
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                backgroundColor: bg,
                borderRadius: 18,
                padding: "22px 14px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                transform: `scale(${podPop.scale})`,
                opacity: podPop.opacity,
              }}
            >
              <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 54, color: textColor, lineHeight: 1.0 }}>
                {p.value}
              </div>
              <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 36, color: REF_COLORS.ink, textAlign: "center", lineHeight: 1.1 }}>
                {p.label}
              </div>
              {p.sub && (
                <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 36, color: "#57554E", textAlign: "center", lineHeight: 1.1 }}>
                  {p.sub}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
