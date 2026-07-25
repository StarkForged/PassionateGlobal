/**
 * Performance targets per docs/13_PERFORMANCE_BUDGET.md.
 * Used to validate builds and guide adaptive rendering decisions.
 */
export const PERFORMANCE_CONFIG = {
  targetFPS: 60,
  minMobileFPS: 45,
  lighthouse: {
    performance: 95,
    accessibility: 100,
    bestPractices: 100,
    seo: 95,
  },
  webVitals: {
    lcpMs: 2500,
    inpMs: 200,
    cls: 0.1,
    fcpMs: 1800,
    ttiMs: 3000,
  },
  bundleBudgetKB: {
    initialJs: 250,
    totalJs: 500,
  },
  maxConcurrentLargeAnimations: 3,
  /** Device pixel ratio clamp per breakpoint — caps GPU cost on smaller/weaker devices. */
  dpr: {
    mobile: [1, 1] as [number, number],
    tablet: [1, 1.5] as [number, number],
    desktop: [1, 2] as [number, number],
  },
  /** R3F's built-in adaptive performance regression (scales down during heavy interaction). */
  adaptive: {
    min: 0.5,
    max: 1,
    debounce: 200,
  },
} as const;
