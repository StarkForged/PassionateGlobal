/**
 * Breakpoint thresholds (px) driving the rendering engine's responsive
 * decisions (DPR, breakpoint-specific budgets). Aligned with the
 * desktop/tablet/mobile grid tiers in docs/04_DESIGN_SYSTEM.md.
 */
export const VIEWPORT_BREAKPOINTS = {
  tablet: 768,
  desktop: 1024,
} as const;
