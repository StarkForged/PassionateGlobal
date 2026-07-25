/**
 * Motion hierarchy per docs/05_MOTION_GUIDELINES.md.
 */
export type MotionLevel = "cinematic" | "interface" | "micro" | "ambient";

export type EasingName = "easeOut" | "easeInOut";

export interface MotionDurationRange {
  min: number;
  max: number;
}

export interface MotionTimingConfig {
  micro: MotionDurationRange;
  interface: MotionDurationRange;
  scene: MotionDurationRange;
  camera: MotionDurationRange;
  story: MotionDurationRange;
}

export interface MotionEasingConfig {
  out: string;
  inOut: string;
}
