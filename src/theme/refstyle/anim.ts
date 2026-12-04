import { Easing, interpolate } from "remotion";

export const popIn = (frame: number, fps: number, startSec: number, dur = 0.42) => {
  if (startSec <= 0.01 && frame === 0) return { scale: 1, opacity: 1 };
  const dt = frame / fps - startSec;
  if (dt < 0) return { scale: 0, opacity: 0 };
  const p = Math.min(Math.max(dt / dur, 0), 1);
  const c1 = 1.9;
  const c3 = c1 + 1;
  const rawScale = 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  const scale = Math.max(rawScale, 0.01);
  const opacity = Math.min(Math.max(dt / 0.14, 0), 1);
  return { scale, opacity };
};

export const exitFactor = (frame: number, fps: number, endSec: number, dur = 0.16) => {
  return Math.min(Math.max((endSec - frame / fps) / dur, 0), 1);
};

export const bob = (frame: number, fps: number, startSec: number, amp = 5) => {
  const dt = Math.max(frame / fps - startSec, 0);
  return amp * Math.sin(dt * 2.2) * Math.min(dt / 0.8, 1);
};

export const pulseScale = (frame: number, fps: number, startSec: number, amp = 0.04) => {
  const dt = Math.max(frame / fps - startSec, 0);
  return 1 + amp * Math.sin(dt * 5.0) * Math.min(dt / 0.5, 1);
};

export const riseIn = (frame: number, fps: number, startSec: number, dur = 0.35, offset = 100) => {
  if (startSec <= 0.01 && frame === 0) return { y: 0, opacity: 1 };
  const dt = frame / fps - startSec;
  if (dt < 0) return { y: offset, opacity: 0 };
  const p = Math.min(Math.max(dt / dur, 0), 1);
  const eased = 1 - Math.pow(1 - p, 3);
  return {
    y: offset * (1 - eased),
    opacity: Math.min(p / 0.45, 1),
  };
};

export const slideInX = (
  frame: number,
  fps: number,
  startSec: number,
  dur = 0.42,
  fromOffset = -140
) => {
  const dt = frame / fps - startSec;
  if (dt < 0) return { dx: fromOffset, opacity: 0 };
  const p = Math.min(Math.max(dt / dur, 0), 1);
  const eased = 1 - Math.pow(1 - p, 3);
  return {
    dx: fromOffset * (1 - eased),
    opacity: Math.min(p / 0.35, 1),
  };
};

export const countValue = (
  frame: number,
  fps: number,
  startSec: number,
  dur: number,
  from: number,
  to: number
) => {
  const p = interpolate(frame / fps, [startSec, startSec + Math.max(dur, 0.05)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  return {
    value: to + (from - to) * (1 - p),
    progress: p,
  };
};
