import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface NetworkGearItem {
  label: string;
  sub?: string;
  color?: string;
}

export interface NetworkGearCardProps {
  title?: string;
  badge?: string;
  items?: NetworkGearItem[];
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const NetworkGearCard: React.FC<NetworkGearCardProps> = ({
  title = "NETWORKING HARDWARE STACK",
  badge = "B2B + INFRA",
  items = [
    { label: "WI-FI ROUTERS", sub: "Wireless", color: "navy" },
    { label: "PoE SWITCHES", sub: "Multi-Port", color: "orange" },
    { label: "CLOUD GEAR", sub: "Managed", color: "green" },
  ],
  x = 0.5,
  y = 0.37,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const pulse = (Math.sin(frame * 0.25) + 1) * 0.5;
  const activePort = Math.floor(frame / 6) % 4;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 420,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "26px 34px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 34, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.pblue,
            color: REF_COLORS.navy,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 30,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          {badge}
        </span>
      </div>

      <div style={{ display: "flex", gap: 18 }}>
        {items.map((item, idx) => {
          const accent = resolveRefColor(item.color, REF_COLORS.navy);
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                backgroundColor: "#EFECE0",
                borderRadius: 18,
                padding: "20px 14px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              {/* Dual-Antenna Wi-Fi Router */}
              {idx === 0 && (
                <svg width="78" height="72" viewBox="0 0 78 72">
                  {/* Animated Wi-Fi signal arcs */}
                  <path
                    d="M27 22 Q39 11 51 22"
                    fill="none"
                    stroke={accent}
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity={0.45 + 0.55 * pulse}
                  />
                  <path
                    d="M20 15 Q39 1 58 15"
                    fill="none"
                    stroke={accent}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity={0.25 + 0.65 * (1 - pulse)}
                  />
                  {/* Left & right antennas */}
                  <rect x="18" y="20" width="5" height="24" rx="2.5" fill="#57554E" />
                  <rect x="55" y="20" width="5" height="24" rx="2.5" fill="#57554E" />
                  {/* Router body */}
                  <rect x="10" y="42" width="58" height="20" rx="6" fill={accent} />
                  <circle cx="22" cy="52" r="3" fill={REF_COLORS.pgreen} />
                  <circle cx="32" cy="52" r="3" fill={REF_COLORS.pyellow} />
                  <rect x="44" y="49" width="16" height="6" rx="3" fill={REF_COLORS.offwhite} opacity={0.85} />
                </svg>
              )}

              {/* Multi-Port PoE Switch */}
              {idx === 1 && (
                <svg width="84" height="72" viewBox="0 0 84 72">
                  <rect x="6" y="24" width="72" height="32" rx="7" fill={accent} />
                  {[0, 1, 2, 3].map((portIdx) => {
                    const px = 14 + portIdx * 15;
                    const lit = portIdx === activePort;
                    return (
                      <g key={portIdx}>
                        <rect x={px} y="34" width="11" height="12" rx="2" fill="#2B2A26" />
                        <circle
                          cx={px + 5.5}
                          cy="29"
                          r="2.4"
                          fill={lit ? REF_COLORS.pyellow : REF_COLORS.pgreen}
                          opacity={lit ? 1 : 0.45}
                        />
                      </g>
                    );
                  })}
                  <path d="M24 14 L24 24 M42 10 L42 24 M60 14 L60 24" stroke="#57554E" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              )}

              {/* Cloud Networking Gear */}
              {idx >= 2 && (
                <svg width="84" height="72" viewBox="0 0 84 72">
                  <path
                    d="M24 46 H60 C66 46 70 41 70 35 C70 29 65 25 59 25 C57 17 50 12 41 12 C31 12 24 19 23 27 C17 28 14 33 14 38 C14 43 18 46 24 46 Z"
                    fill={accent}
                  />
                  <line x1="42" y1="46" x2="42" y2="57" stroke="#57554E" strokeWidth="3.5" />
                  <circle cx="26" cy="61" r="4" fill={accent} />
                  <circle cx="42" cy="61" r="4.5" fill={REF_COLORS.orange} opacity={0.55 + 0.45 * pulse} />
                  <circle cx="58" cy="61" r="4" fill={accent} />
                  <line x1="26" y1="61" x2="58" y2="61" stroke="#57554E" strokeWidth="3" />
                </svg>
              )}

              <div
                style={{
                  fontFamily: REF_FONT,
                  fontWeight: 800,
                  fontSize: 32,
                  color: accent,
                  textAlign: "center",
                  lineHeight: 1.12,
                }}
              >
                {item.label}
              </div>
              {item.sub && (
                <div
                  style={{
                    fontFamily: REF_FONT,
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#57554E",
                    textAlign: "center",
                    lineHeight: 1.1,
                  }}
                >
                  {item.sub}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
