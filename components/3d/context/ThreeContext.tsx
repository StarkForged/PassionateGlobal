"use client";

import { createContext } from "react";

import type { ViewportInfo } from "@/types";

export interface ThreeContextValue {
  viewport: ViewportInfo;
  prefersReducedMotion: boolean;
}

/**
 * Shared rendering-engine state (viewport + motion preference). Consumed
 * via useThreeScene rather than directly, so the null default only ever
 * surfaces as the "used outside ThreeProvider" invariant.
 */
export const ThreeContext = createContext<ThreeContextValue | null>(null);
