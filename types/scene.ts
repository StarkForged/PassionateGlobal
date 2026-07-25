import type { CameraConfig } from "./camera";

export interface LightConfig {
  color: string;
  intensity: number;
}

export interface DirectionalLightConfig extends LightConfig {
  position: [number, number, number];
}

export interface LightingConfig {
  ambient: LightConfig;
  hemisphere: LightConfig;
  directional: DirectionalLightConfig;
  rim: DirectionalLightConfig;
}

export interface SceneConfig {
  camera: CameraConfig;
  lighting: LightingConfig;
  background: string;
}
