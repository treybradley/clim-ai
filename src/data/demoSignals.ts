import type { DemoLocation } from "@/data/demoWeather";

export type SignalStatus = "clear" | "watch" | "advisory";

export type ClimateSignal = {
  region: string;
  metric: string;
  reading: string;
  intensity: number;
  status: SignalStatus;
  /** Marker position on the regional map, percent 0–100. */
  x: number;
  y: number;
};

export type SignalMapFocus = {
  label: string;
  lat: number;
  lon: number;
};

export const signalMapFocusByLocation: Record<DemoLocation, SignalMapFocus> = {
  "Austin, TX": { label: "Central Texas", lat: 30.27, lon: -97.74 },
  "Des Moines, IA": { label: "Central Plains", lat: 41.59, lon: -93.62 },
  "Chicago, IL": { label: "Great Lakes", lat: 41.88, lon: -87.63 },
  "Denver, CO": { label: "Front Range", lat: 39.74, lon: -104.99 },
};

export const demoSignalsByLocation: Record<DemoLocation, ClimateSignal[]> = {
  "Austin, TX": [
    { region: "Hill Country", metric: "Heat index", reading: "102°F", intensity: 86, status: "advisory", x: 28, y: 52 },
    { region: "Gulf moisture", metric: "Precip chance", reading: "35%", intensity: 48, status: "watch", x: 72, y: 68 },
    { region: "I-35 corridor", metric: "Wind gust", reading: "18 mph", intensity: 32, status: "clear", x: 48, y: 38 },
    { region: "Edwards Aquifer", metric: "Soil moisture", reading: "41%", intensity: 55, status: "watch", x: 40, y: 72 },
  ],
  "Des Moines, IA": [
    { region: "Central Plains", metric: "Storm risk", reading: "High", intensity: 78, status: "advisory", x: 46, y: 44 },
    { region: "Corn Belt", metric: "Soil moisture", reading: "68%", intensity: 72, status: "watch", x: 68, y: 58 },
    { region: "Missouri Valley", metric: "Wind shear", reading: "42 kt", intensity: 64, status: "watch", x: 30, y: 66 },
    { region: "Des Moines metro", metric: "Precip chance", reading: "68%", intensity: 70, status: "advisory", x: 52, y: 48 },
  ],
  "Chicago, IL": [
    { region: "Lake Michigan", metric: "Onshore wind", reading: "16 mph", intensity: 58, status: "watch", x: 78, y: 36 },
    { region: "Loop / O'Hare", metric: "Visibility", reading: "9 mi", intensity: 22, status: "clear", x: 54, y: 48 },
    { region: "Midwest front", metric: "Temp drop", reading: "-5°F/6h", intensity: 44, status: "watch", x: 32, y: 42 },
    { region: "Illinois River", metric: "Precip chance", reading: "45%", intensity: 51, status: "watch", x: 44, y: 72 },
  ],
  "Denver, CO": [
    { region: "Front Range", metric: "Wind advisory", reading: "28 mph", intensity: 74, status: "advisory", x: 38, y: 46 },
    { region: "Metro Denver", metric: "Humidity", reading: "22%", intensity: 18, status: "clear", x: 52, y: 54 },
    { region: "Continental Divide", metric: "Snow level", reading: "11.2k ft", intensity: 36, status: "clear", x: 24, y: 40 },
    { region: "Plains outflow", metric: "Precip chance", reading: "36%", intensity: 42, status: "watch", x: 74, y: 58 },
  ],
};

export function getDemoSignals(location: string): ClimateSignal[] {
  return (
    demoSignalsByLocation[location as DemoLocation] ?? demoSignalsByLocation["Austin, TX"]
  );
}

export function getSignalMapFocus(location: string): SignalMapFocus {
  return (
    signalMapFocusByLocation[location as DemoLocation] ??
    signalMapFocusByLocation["Austin, TX"]
  );
}

export function signalBoardStats(signals: ClimateSignal[]) {
  const active = signals.filter((signal) => signal.status !== "clear").length;
  const confidence = Math.round(
    signals.reduce((sum, signal) => sum + (100 - Math.abs(signal.intensity - 50) * 0.2), 0) /
      signals.length,
  );
  return {
    activeSignals: active + signals.length * 8,
    industries: 8,
    confidence: Math.min(96, Math.max(84, confidence)),
  };
}
