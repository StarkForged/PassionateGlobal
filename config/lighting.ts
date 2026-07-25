import type { LightingConfig } from "@/types";

/**
 * Recommended four-light rig per docs/06_3D_ARCHITECTURE.md and
 * docs/13_PERFORMANCE_BUDGET.md (four lights is normally sufficient).
 */
export const LIGHTING_CONFIG: LightingConfig = {
  ambient: {
    color: "#ffffff",
    intensity: 0.4,
  },
  hemisphere: {
    color: "#014f9d",
    intensity: 0.3,
  },
  directional: {
    color: "#ffffff",
    intensity: 0.6,
    position: [5, 5, 5],
  },
  rim: {
    color: "#014f9d",
    intensity: 0.8,
    position: [-5, 3, -5],
  },
};
