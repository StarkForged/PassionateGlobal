/**
 * Shared Suspense/error/no-WebGL fallback. Intentionally renders nothing —
 * the engine has no visible content yet, and meaningful page content must
 * always live outside the canvas per docs/06_3D_ARCHITECTURE.md.
 */
export function CanvasFallback() {
  return null;
}
