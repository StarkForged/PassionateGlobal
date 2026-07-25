import type { MotionEasingConfig, MotionTimingConfig } from "@/types";

/**
 * Timing bands per docs/05_MOTION_GUIDELINES.md.
 * All durations are in milliseconds.
 */
export const MOTION_TIMING: MotionTimingConfig = {
  micro: { min: 150, max: 250 },
  interface: { min: 300, max: 600 },
  scene: { min: 800, max: 1500 },
  camera: { min: 1200, max: 2500 },
  story: { min: 1500, max: 3000 },
};

/**
 * GSAP-compatible easing names. Bounce/elastic/back are intentionally
 * excluded per the Motion Guidelines.
 */
export const MOTION_EASING: MotionEasingConfig = {
  out: "power2.out",
  inOut: "power2.inOut",
};
