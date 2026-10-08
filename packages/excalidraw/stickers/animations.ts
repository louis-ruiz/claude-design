import type { ExcalidrawElement } from "@excalidraw/element/types";

import type { StickerId } from "./stickers";

/** where the sticker pivots, as a fraction of its height from the center */
type Anchor = "center" | "top" | "bottom";

export type StickerPose = {
  scaleX: number;
  scaleY: number;
  /** radians, clockwise */
  rotation: number;
  /** fraction of the sticker height (negative = up) */
  offsetY: number;
  anchor: Anchor;
};

const TAU = Math.PI * 2;

const smoothstep = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

/** triangular bump in [0, 1] centered on `center`, squared for a soft peak */
const bump = (x: number, center: number, width: number) =>
  Math.pow(Math.max(0, 1 - Math.abs(x - center) / width), 2);

const IDENTITY: StickerPose = {
  scaleX: 1,
  scaleY: 1,
  rotation: 0,
  offsetY: 0,
  anchor: "center",
};

/** each sticker has its own personality; `t` is seconds since hover start */
const POSES: Record<StickerId, (t: number) => StickerPose> = {
  // spins once with a little pop, rests, repeats
  star: (t) => {
    const p = Math.min(1, (t % 1.5) / 0.9);
    const s = 1 + 0.14 * Math.sin(Math.PI * p);
    return {
      ...IDENTITY,
      rotation: TAU * easeInOutCubic(p),
      scaleX: s,
      scaleY: s,
    };
  },
  // double heartbeat
  heart: (t) => {
    const u = t % 0.95;
    const s = 1 + 0.2 * bump(u, 0.1, 0.16) + 0.14 * bump(u, 0.33, 0.16);
    return { ...IDENTITY, scaleX: s, scaleY: s };
  },
  // happy bounce with a head tilt
  smile: (t) => {
    const hop = Math.abs(Math.sin(t * Math.PI * 2.4));
    return {
      ...IDENTITY,
      rotation: 0.16 * Math.sin(t * TAU * 1.2),
      offsetY: -0.12 * hop,
      scaleX: 1 + 0.05 * (1 - hop),
      scaleY: 1 - 0.05 * (1 - hop),
    };
  },
  // springy "validated" pop
  check: (t) => {
    const u = t % 1.6;
    const s = 1 + 0.32 * Math.exp(-4.5 * u) * Math.sin(u * 15);
    return { ...IDENTITY, scaleX: s, scaleY: s };
  },
  // swings like a hanging bulb
  idea: (t) => {
    const s = 1 + 0.04 * Math.sin(t * TAU * 2.2);
    return {
      ...IDENTITY,
      anchor: "top",
      rotation: 0.24 * Math.sin(t * TAU * 1.1),
      scaleX: s,
      scaleY: s,
    };
  },
  // flickers, anchored at the bottom
  fire: (t) => {
    const sy =
      1 + 0.09 * Math.sin(t * TAU * 5) + 0.05 * Math.sin(t * TAU * 8.3 + 1);
    return {
      ...IDENTITY,
      anchor: "bottom",
      scaleY: sy,
      scaleX: 1 - 0.5 * (sy - 1) + 0.03 * Math.sin(t * TAU * 6.7),
      rotation: 0.06 * Math.sin(t * TAU * 3.1),
    };
  },
};

/** blends from rest to full motion so the animation doesn't jump on hover */
export const getStickerPose = (
  id: StickerId,
  elapsedMs: number,
): StickerPose => {
  const pose = (POSES[id] ?? (() => IDENTITY))(elapsedMs / 1000);
  const k = smoothstep(elapsedMs / 150);
  return {
    anchor: pose.anchor,
    scaleX: 1 + (pose.scaleX - 1) * k,
    scaleY: 1 + (pose.scaleY - 1) * k,
    rotation: pose.rotation * k,
    offsetY: pose.offsetY * k,
  };
};

/** stickers are image elements tagged with `customData.stickerId` on insertion */
export const getStickerId = (element: ExcalidrawElement): StickerId | null =>
  element.type === "image" && !element.crop && element.customData?.stickerId
    ? (element.customData.stickerId as StickerId)
    : null;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
