import type { GeoCoordinate } from "./globe";

export interface ConnectionArc {
  id: string;
  from: GeoCoordinate;
  to: GeoCoordinate;
  color: string;
  duration: number;
}
