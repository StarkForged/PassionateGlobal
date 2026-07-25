export type Vector3Tuple = [number, number, number];

export interface CameraConfig {
  position: Vector3Tuple;
  target: Vector3Tuple;
  fov: number;
  near: number;
  far: number;
}
