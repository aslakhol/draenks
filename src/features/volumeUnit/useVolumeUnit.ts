import { useSyncExternalStore } from "react";
import { MeasurementUnit } from "@/backend/utils/zod";

export type VolumeUnit = Extract<MeasurementUnit, "OZ" | "ML">;

const storageKey = "volumeUnit";
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

// tRPC's SSR prepass calls getSnapshot on the server, ignoring getServerSnapshot.
const getSnapshot = (): VolumeUnit =>
  typeof window !== "undefined" && localStorage.getItem(storageKey) === "ML"
    ? "ML"
    : "OZ";

const getServerSnapshot = (): VolumeUnit => "OZ";

const setVolumeUnit = (unit: VolumeUnit) => {
  localStorage.setItem(storageKey, unit);
  listeners.forEach((listener) => listener());
};

export const useVolumeUnit = () => {
  const volumeUnit = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  return [volumeUnit, setVolumeUnit] as const;
};
