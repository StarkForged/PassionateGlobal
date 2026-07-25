import type {
  CameraConfig,
  CameraTargetConfig,
  CameraTargetsConfig,
  ResponsiveCameraTargetsConfig,
} from "@/types";

/**
 * Default cinematic camera per docs/06_3D_ARCHITECTURE.md.
 * Stable perspective camera, no extreme FOV or fish-eye distortion.
 */
export const CAMERA_CONFIG: CameraConfig = {
  position: [0, 0, 5],
  target: [0, 0, 0],
  fov: 45,
  near: 0.1,
  far: 1000,
};

function createTargets(pose: CameraTargetConfig): CameraTargetsConfig {
  return {
    hero: pose,
    globalReach: pose,
    industries: pose,
    process: pose,
    testimonials: pose,
    cta: pose,
  };
}

/**
 * Named camera poses per storyboard scene (docs/03_STORYBOARD.md), one set
 * per breakpoint. All six targets currently share an identical pose —
 * per-scene cinematography isn't specified yet and is deferred to the
 * Story Engine phase. This phase only prepares the config surface and a
 * sensible responsive default (pull back and widen FOV on smaller
 * viewports to keep future scene content framed consistently).
 */
export const CAMERA_TARGETS: ResponsiveCameraTargetsConfig = {
  desktop: createTargets({ position: [0, 0, 5], target: [0, 0, 0], fov: 45 }),
  tablet: createTargets({ position: [0, 0, 6], target: [0, 0, 0], fov: 48 }),
  mobile: createTargets({ position: [0, 0, 7], target: [0, 0, 0], fov: 52 }),
};

/**
 * Camera debug logging. Disabled by default; CameraDebugger also hard-gates
 * on NODE_ENV so it can never activate in a production build regardless of
 * this flag.
 */
export const CAMERA_DEBUG_CONFIG = {
  enabled: false,
} as const;
