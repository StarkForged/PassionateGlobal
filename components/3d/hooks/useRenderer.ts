"use client";

import { useMemo } from "react";

import type { ViewportInfo } from "@/types";

import { resolveDpr, resolveFrameloop } from "../utils/renderer";

export interface RendererSettings {
  dpr: [number, number];
  frameloop: "always" | "demand";
}

/**
 * Derives Canvas-level performance settings (adaptive DPR, frameloop mode)
 * from viewport and motion-preference state.
 */
export function useRenderer(
  viewport: ViewportInfo,
  prefersReducedMotion: boolean,
): RendererSettings {
  return useMemo(
    () => ({
      dpr: resolveDpr(viewport.breakpoint),
      frameloop: resolveFrameloop(prefersReducedMotion),
    }),
    [viewport.breakpoint, prefersReducedMotion],
  );
}
