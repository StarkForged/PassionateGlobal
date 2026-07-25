import { Object3D, Vector3 } from "three";

import { CAMERA_TARGETS } from "@/config";
import type {
  Breakpoint,
  CameraTargetConfig,
  CameraTargetName,
  Vector3Tuple,
} from "@/types";

/**
 * Pure camera math — no React, no live Three.js scene/renderer access.
 * Resolves config values and derives orientation using a throwaway
 * Object3D as a calculator, never a mounted scene member.
 */

export function resolveCameraTarget(
  name: CameraTargetName,
  breakpoint: Breakpoint,
): CameraTargetConfig {
  return CAMERA_TARGETS[breakpoint][name];
}

export function computeLookAtEuler(
  position: Vector3Tuple,
  target: Vector3Tuple,
): Vector3Tuple {
  const object = new Object3D();
  object.position.set(...position);
  object.lookAt(new Vector3(...target));

  return [object.rotation.x, object.rotation.y, object.rotation.z];
}
