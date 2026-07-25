"use client";

import type { ReactNode } from "react";

import type { CameraTargetName } from "@/types";

import { useCamera } from "../hooks/useCamera";

interface CameraTargetProps {
  name: CameraTargetName;
  children?: ReactNode;
}

/**
 * Declares a named camera target's associated scene content. Renders
 * children only while that target is the active one in CameraController.
 * No transition/animation between targets happens here — that arrives
 * with the Story Engine phase; this phase only gates visibility.
 */
export function CameraTarget({ name, children }: CameraTargetProps) {
  const { state } = useCamera();

  if (state.target !== name) return null;

  return <>{children}</>;
}
