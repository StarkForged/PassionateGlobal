"use client";

import { createContext } from "react";

import type { CameraState, CameraTargetName } from "@/types";

export interface CameraContextValue {
  state: CameraState;
  setTarget: (target: CameraTargetName) => void;
}

/**
 * Camera state and control surface, provided by CameraController. Kept
 * separate from ThreeContext (Phase 2) — camera concerns stay independent
 * of the generic viewport/motion state per the layered architecture in
 * docs/07_TECHNICAL_ARCHITECTURE.md.
 */
export const CameraContext = createContext<CameraContextValue | null>(null);
