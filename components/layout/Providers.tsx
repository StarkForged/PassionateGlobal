"use client";

import type { ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Single composition root for app-wide client providers. Kept empty of
 * behavior in Phase 1; later phases attach Lenis, GSAP context, and story
 * state here instead of nesting providers directly in the root layout.
 */
export function Providers({ children }: ProvidersProps) {
  return <>{children}</>;
}
