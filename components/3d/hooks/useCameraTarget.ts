"use client";

import { useMemo } from "react";

import type { CameraTargetConfig, CameraTargetName } from "@/types";

import { resolveCameraTarget } from "../utils/camera";
import { useThreeScene } from "./useThreeScene";

/**
 * Resolves a named target's breakpoint-aware pose directly from config,
 * independent of whichever target is currently active in
 * CameraController. Useful for components that need to reason about a
 * target other than the current one.
 */
export function useCameraTarget(name: CameraTargetName): CameraTargetConfig {
  const { viewport } = useThreeScene();

  return useMemo(
    () => resolveCameraTarget(name, viewport.breakpoint),
    [name, viewport.breakpoint],
  );
}
