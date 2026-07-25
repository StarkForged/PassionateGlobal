"use client";

import { useMemo, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks";

import { ThreeContext } from "../context/ThreeContext";
import { useViewport } from "../hooks/useViewport";

interface ThreeProviderProps {
  children: ReactNode;
}

/**
 * Computes the rendering engine's shared state once and exposes it via
 * ThreeContext. Deliberately separate from SceneCanvas so viewport/motion
 * tracking works even before the Canvas itself mounts.
 */
export function ThreeProvider({ children }: ThreeProviderProps) {
  const viewport = useViewport();
  const prefersReducedMotion = useReducedMotion();

  const value = useMemo(
    () => ({ viewport, prefersReducedMotion }),
    [viewport, prefersReducedMotion],
  );

  return (
    <ThreeContext.Provider value={value}>{children}</ThreeContext.Provider>
  );
}
