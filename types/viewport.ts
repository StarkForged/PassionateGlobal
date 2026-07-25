export type Breakpoint = "mobile" | "tablet" | "desktop";

export interface ViewportInfo {
  width: number;
  height: number;
  aspect: number;
  breakpoint: Breakpoint;
}
