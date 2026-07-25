import { PERFORMANCE_CONFIG, VIEWPORT_BREAKPOINTS } from "@/config";
import type { Breakpoint } from "@/types";

/**
 * Pure, framework-agnostic helpers behind the rendering engine's
 * responsive/performance decisions. No React, no Three.js instances.
 */

export function resolveBreakpoint(width: number): Breakpoint {
  if (width < VIEWPORT_BREAKPOINTS.tablet) return "mobile";
  if (width < VIEWPORT_BREAKPOINTS.desktop) return "tablet";
  return "desktop";
}

export function resolveDpr(breakpoint: Breakpoint): [number, number] {
  return PERFORMANCE_CONFIG.dpr[breakpoint];
}

export function resolveFrameloop(
  prefersReducedMotion: boolean,
): "always" | "demand" {
  return prefersReducedMotion ? "demand" : "always";
}
