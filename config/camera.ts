import type { CameraConfig } from "@/types";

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
