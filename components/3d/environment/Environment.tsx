"use client";

import type { ReactNode } from "react";

interface EnvironmentProps {
  children?: ReactNode;
}

/**
 * Reserved composition slot in the rendering pipeline (Environment sits
 * between Lighting and Globe per docs/06_3D_ARCHITECTURE.md). Atmosphere,
 * stars, and ambient particles attach here in later phases; it renders
 * nothing on its own.
 */
export function Environment({ children }: EnvironmentProps) {
  return <>{children}</>;
}
