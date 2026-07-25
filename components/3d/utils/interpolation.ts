import type { Vector3Tuple } from "@/types";

/**
 * Pure numeric interpolation helpers. Not wired into any animation loop
 * yet — the future Story Engine phase (GSAP/ScrollTrigger) will call these
 * while tweening camera state over time.
 */

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp(t, 0, 1);
}

export function lerpVector3(
  start: Vector3Tuple,
  end: Vector3Tuple,
  t: number,
): Vector3Tuple {
  return [
    lerp(start[0], end[0], t),
    lerp(start[1], end[1], t),
    lerp(start[2], end[2], t),
  ];
}
