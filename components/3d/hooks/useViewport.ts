"use client";

import { useEffect, useState } from "react";

import type { ViewportInfo } from "@/types";

import { resolveBreakpoint } from "../utils/renderer";

function getViewportInfo(): ViewportInfo {
  if (typeof window === "undefined") {
    return { width: 0, height: 0, aspect: 1, breakpoint: "desktop" };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;

  return {
    width,
    height,
    aspect: width / height,
    breakpoint: resolveBreakpoint(width),
  };
}

/**
 * Tracks viewport dimensions and breakpoint for the rendering engine.
 * Scoped to components/3d — keeps the engine independent from any
 * app-level viewport concerns.
 */
export function useViewport(): ViewportInfo {
  const [viewport, setViewport] = useState(getViewportInfo);

  useEffect(() => {
    const handleResize = () => setViewport(getViewportInfo());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return viewport;
}
