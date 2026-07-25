/**
 * Numeric/hex mirror of styles/tokens.css for contexts that cannot read
 * CSS custom properties (Three.js materials, canvas fills, etc.).
 * Keep in sync with styles/tokens.css — do not diverge.
 */
export const THEME_CONFIG = {
  colors: {
    navy: "#01152d",
    blue: "#014f9d",
    white: "#ffffff",
    grayLight: "#eff4f9",
    blueGlow: "#014f9d",
    muted: "#7d8ba1",
    success: "#1fae6e",
    warning: "#e5a73b",
    error: "#e5484d",
  },
} as const;
