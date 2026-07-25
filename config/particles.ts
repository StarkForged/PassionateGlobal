import type { MotionDurationRange } from "@/types";

/**
 * Particle count budget per breakpoint, per docs/13_PERFORMANCE_BUDGET.md.
 * Density should scale down automatically on smaller viewports.
 */
export interface ParticlesConfig {
  desktop: MotionDurationRange;
  tablet: MotionDurationRange;
  mobile: MotionDurationRange;
}

export const PARTICLES_CONFIG: ParticlesConfig = {
  desktop: { min: 300, max: 600 },
  tablet: { min: 150, max: 300 },
  mobile: { min: 50, max: 150 },
};
