"use client";

import { useEffect } from "react";

import { CAMERA_DEBUG_CONFIG } from "@/config";

import { useCamera } from "../hooks/useCamera";

/**
 * Development-only camera state logger. Renders nothing — no meshes, no
 * DOM UI — it only writes to the console, and only when
 * CAMERA_DEBUG_CONFIG.enabled is true AND the app is not running a
 * production build. Both conditions must hold; neither alone is enough.
 */
export function CameraDebugger() {
  const { state } = useCamera();
  const isEnabled =
    CAMERA_DEBUG_CONFIG.enabled && process.env.NODE_ENV !== "production";

  useEffect(() => {
    if (!isEnabled) return;
    console.info("[CameraDebugger]", state);
  }, [isEnabled, state]);

  return null;
}
