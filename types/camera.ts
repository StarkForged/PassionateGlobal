import type { Breakpoint, ViewportInfo } from "./viewport";

export type Vector3Tuple = [number, number, number];

export interface CameraConfig {
  position: Vector3Tuple;
  target: Vector3Tuple;
  fov: number;
  near: number;
  far: number;
}

export type CameraProjection = "perspective";

/**
 * Named camera vantage points, one per storyboard scene
 * (docs/03_STORYBOARD.md).
 */
export type CameraTargetName =
  "hero" | "globalReach" | "industries" | "process" | "testimonials" | "cta";

export interface CameraTargetConfig {
  position: Vector3Tuple;
  target: Vector3Tuple;
  fov: number;
}

export type CameraTargetsConfig = Record<CameraTargetName, CameraTargetConfig>;

export type ResponsiveCameraTargetsConfig = Record<
  Breakpoint,
  CameraTargetsConfig
>;

/**
 * Snapshot of camera state exposed by CameraController. Position/rotation
 * reflect the currently resolved target's config, not a live Three.js
 * object — no per-frame syncing happens until the Story Engine phase.
 */
export interface CameraState {
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  target: CameraTargetName;
  viewport: ViewportInfo;
  aspect: number;
  projection: CameraProjection;
  prefersReducedMotion: boolean;
}
