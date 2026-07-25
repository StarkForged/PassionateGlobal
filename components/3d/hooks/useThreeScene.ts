"use client";

import { useContext } from "react";

import { ThreeContext, type ThreeContextValue } from "../context/ThreeContext";

/**
 * Reads the rendering engine's shared state. Must be used within a
 * ThreeProvider (SceneCanvas mounts one automatically).
 */
export function useThreeScene(): ThreeContextValue {
  const context = useContext(ThreeContext);

  if (!context) {
    throw new Error("useThreeScene must be used within a ThreeProvider");
  }

  return context;
}
