"use client";

import { PerspectiveCamera } from "@react-three/drei";
import type { PerspectiveCamera as PerspectiveCameraImpl } from "three";

import { CAMERA_CONFIG } from "@/config";

/**
 * Static, config-driven perspective camera. Responsive aspect handling is
 * automatic via R3F on canvas resize. No animation, no interaction —
 * camera movement is owned by the story engine in a later phase.
 */
export function CameraRig() {
  return (
    <PerspectiveCamera
      makeDefault
      position={CAMERA_CONFIG.position}
      fov={CAMERA_CONFIG.fov}
      near={CAMERA_CONFIG.near}
      far={CAMERA_CONFIG.far}
      onUpdate={(camera: PerspectiveCameraImpl) =>
        camera.lookAt(...CAMERA_CONFIG.target)
      }
    />
  );
}
