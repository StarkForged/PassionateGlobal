"use client";

import { useMemo, useState, type ReactNode } from "react";

import type { CameraState, CameraTargetName } from "@/types";

import {
  CameraContext,
  type CameraContextValue,
} from "../context/CameraContext";
import { useThreeScene } from "../hooks/useThreeScene";
import { computeLookAtEuler, resolveCameraTarget } from "../utils/camera";

interface CameraControllerProps {
  children?: ReactNode;
  initialTarget?: CameraTargetName;
}

const DEFAULT_TARGET: CameraTargetName = "hero";

/**
 * Owns camera state (current target, resolved pose, viewport, projection,
 * reduced-motion) and exposes it via CameraContext. Deliberately does not
 * move the live Three.js camera — CameraRig (Phase 2, frozen) remains the
 * static, approved camera element. A future Story Engine phase reads this
 * state — and calls setTarget — to drive real camera motion via GSAP.
 *
 * Reuses useThreeScene (Phase 2) rather than tracking viewport/motion
 * again, so it must be mounted within a ThreeProvider (SceneCanvas already
 * provides one).
 */
export function CameraController({
  children,
  initialTarget = DEFAULT_TARGET,
}: CameraControllerProps) {
  const { viewport, prefersReducedMotion } = useThreeScene();
  const [target, setTarget] = useState<CameraTargetName>(initialTarget);

  const state: CameraState = useMemo(() => {
    const pose = resolveCameraTarget(target, viewport.breakpoint);

    return {
      position: pose.position,
      rotation: computeLookAtEuler(pose.position, pose.target),
      target,
      viewport,
      aspect: viewport.aspect,
      projection: "perspective",
      prefersReducedMotion,
    };
  }, [target, viewport, prefersReducedMotion]);

  const value: CameraContextValue = useMemo(
    () => ({ state, setTarget }),
    [state],
  );

  return (
    <CameraContext.Provider value={value}>{children}</CameraContext.Provider>
  );
}
