"use client";

import { useContext } from "react";

import {
  CameraContext,
  type CameraContextValue,
} from "../context/CameraContext";

/**
 * Reads camera state and the setTarget control surface. Must be used
 * within a CameraController.
 */
export function useCamera(): CameraContextValue {
  const context = useContext(CameraContext);

  if (!context) {
    throw new Error("useCamera must be used within a CameraController");
  }

  return context;
}
