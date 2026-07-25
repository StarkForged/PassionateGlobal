"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, type ReactNode } from "react";

import { PERFORMANCE_CONFIG } from "@/config";

import { useRenderer } from "../hooks/useRenderer";
import { useThreeScene } from "../hooks/useThreeScene";
import { ThreeProvider } from "../providers/ThreeProvider";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import { CanvasFallback } from "./CanvasFallback";
import { Scene } from "./Scene";

interface SceneCanvasProps {
  children?: ReactNode;
  className?: string;
}

/**
 * Public entry point of the rendering engine. One canvas, one WebGL
 * context, reused across every scene the storytelling experience needs —
 * consuming code should only ever import SceneCanvas from
 * @/components/3d, never the internal pieces directly.
 */
export function SceneCanvas({ children, className }: SceneCanvasProps) {
  return (
    <ThreeProvider>
      <SceneCanvasRenderer className={className}>
        {children}
      </SceneCanvasRenderer>
    </ThreeProvider>
  );
}

function SceneCanvasRenderer({ children, className }: SceneCanvasProps) {
  const { viewport, prefersReducedMotion } = useThreeScene();
  const { dpr, frameloop } = useRenderer(viewport, prefersReducedMotion);

  return (
    <CanvasErrorBoundary fallback={<CanvasFallback />}>
      <Canvas
        className={className}
        tabIndex={-1}
        aria-hidden="true"
        dpr={dpr}
        frameloop={frameloop}
        performance={PERFORMANCE_CONFIG.adaptive}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        fallback={<CanvasFallback />}
      >
        <Suspense fallback={<CanvasFallback />}>
          <Scene>{children}</Scene>
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
