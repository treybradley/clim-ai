import type { WeatherResponse } from "@/types/weather";

function forecast(
  days: Array<{ label: string; temperature: number; rainProbability: number }>,
): WeatherResponse["forecast"] {
  const base = new Date("2026-08-01T12:00:00Z");
  return days.map((day, index) => {
    const date = new Date(base);
    date.setUTCDate(base.getUTCDate() + index);
    return {
      date: date.toISOString().slice(0, 10),
      label: day.label,
      temperature: day.temperature,
      rainProbability: day.rainProbability,
    };
  });
}

export const locationOptions = [
  { label: "Austin, TX", value: "Austin, TX" },
  { label: "Des Moines, IA", value: "Des Moines, IA" },
  { label: "Chicago, IL", value: "Chicago, IL" },
  { label: "Denver, CO", value: "Denver, CO" },
] as const;

export type DemoLocation = (typeof locationOptions)[number]["value"];

export const demoWeatherByLocation: Record<DemoLocation, WeatherResponse> = {
  "Austin, TX": {
    current: {
      temperature: 94,
      feelsLike: 98,
      description: "Hot and partly cloudy",
      humidity: 48,
      windSpeed: 9,
      location: "Austin, TX",
      updatedAt: "2026-08-01T14:00:00Z",
    },
    forecast: forecast([
      { label: "Sat", temperature: 96, rainProbability: 12 },
      { label: "Sun", temperature: 97, rainProbability: 18 },
      { label: "Mon", temperature: 93, rainProbability: 35 },
      { label: "Tue", temperature: 89, rainProbability: 52 },
      { label: "Wed", temperature: 88, rainProbability: 40 },
    ]),
    source: "demo",
    priorityCount: 4,
    nextShiftHours: 8,
  },
  "Des Moines, IA": {
    current: {
      temperature: 78,
      feelsLike: 79,
      description: "Humid with building storms",
      humidity: 72,
      windSpeed: 14,
      location: "Des Moines, IA",
      updatedAt: "2026-08-01T14:00:00Z",
    },
    forecast: forecast([
      { label: "Sat", temperature: 81, rainProbability: 44 },
      { label: "Sun", temperature: 76, rainProbability: 68 },
      { label: "Mon", temperature: 74, rainProbability: 72 },
      { label: "Tue", temperature: 77, rainProbability: 38 },
      { label: "Wed", temperature: 80, rainProbability: 22 },
    ]),
    source: "demo",
    priorityCount: 5,
    nextShiftHours: 5,
  },
  "Chicago, IL": {
    current: {
      temperature: 71,
      feelsLike: 69,
      description: "Breezy lakeside conditions",
      humidity: 58,
      windSpeed: 16,
      location: "Chicago, IL",
      updatedAt: "2026-08-01T14:00:00Z",
    },
    forecast: forecast([
      { label: "Sat", temperature: 73, rainProbability: 20 },
      { label: "Sun", temperature: 70, rainProbability: 28 },
      { label: "Mon", temperature: 68, rainProbability: 45 },
      { label: "Tue", temperature: 72, rainProbability: 30 },
      { label: "Wed", temperature: 75, rainProbability: 15 },
    ]),
    source: "demo",
    priorityCount: 3,
    nextShiftHours: 11,
  },
  "Denver, CO": {
    current: {
      temperature: 82,
      feelsLike: 80,
      description: "Dry with afternoon wind",
      humidity: 22,
      windSpeed: 18,
      location: "Denver, CO",
      updatedAt: "2026-08-01T14:00:00Z",
    },
    forecast: forecast([
      { label: "Sat", temperature: 84, rainProbability: 8 },
      { label: "Sun", temperature: 86, rainProbability: 14 },
      { label: "Mon", temperature: 79, rainProbability: 36 },
      { label: "Tue", temperature: 77, rainProbability: 42 },
      { label: "Wed", temperature: 81, rainProbability: 18 },
    ]),
    source: "demo",
    priorityCount: 4,
    nextShiftHours: 6,
  },
};

export function getDemoWeather(location: string): WeatherResponse {
  return demoWeatherByLocation[location as DemoLocation] ?? demoWeatherByLocation["Austin, TX"];
}
