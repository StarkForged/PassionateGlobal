export interface GlobeConfig {
  radius: number;
  dotDensity: number;
  dotColor: string;
  atmosphereColor: string;
  glowColor: string;
  rotationSpeed: number;
}

export interface GeoCoordinate {
  lat: number;
  lng: number;
}
