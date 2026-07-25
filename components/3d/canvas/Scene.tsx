"use client";

import type { ReactNode } from "react";

import { CameraRig } from "../camera/CameraRig";
import { Environment } from "../environment/Environment";
import { Lighting } from "../lighting/Lighting";

interface SceneProps {
  children?: ReactNode;
}

/**
 * Composes the camera, lighting, and environment extension slot. Future
 * scene objects (globe, particles, connection arcs) are passed in as
 * children rather than being owned by the engine itself.
 */
export function Scene({ children }: SceneProps) {
  return (
    <>
      <CameraRig />
      <Lighting />
      <Environment>{children}</Environment>
    </>
  );
}
