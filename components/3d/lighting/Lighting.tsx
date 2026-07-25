"use client";

import { LIGHTING_CONFIG } from "@/config";

/**
 * Four-light rig (ambient, hemisphere, directional, rim) per
 * docs/06_3D_ARCHITECTURE.md. Fully config-driven — never hardcode
 * light values in a consuming scene.
 */
export function Lighting() {
  const { ambient, hemisphere, directional, rim } = LIGHTING_CONFIG;

  return (
    <>
      <ambientLight color={ambient.color} intensity={ambient.intensity} />
      <hemisphereLight
        color={hemisphere.color}
        intensity={hemisphere.intensity}
      />
      <directionalLight
        color={directional.color}
        intensity={directional.intensity}
        position={directional.position}
      />
      <directionalLight
        color={rim.color}
        intensity={rim.intensity}
        position={rim.position}
      />
    </>
  );
}
