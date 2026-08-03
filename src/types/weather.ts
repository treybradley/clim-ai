export type ForecastPoint = {
  date: string;
  label: string;
  temperature: number;
  rainProbability: number;
};

export type WeatherSnapshot = {
  temperature: number;
  feelsLike: number;
  description: string;
  humidity: number;
  windSpeed: number;
  location: string;
  updatedAt: string;
};

export type WeatherResponse = {
  current: WeatherSnapshot;
  forecast: ForecastPoint[];
  source: "demo";
  priorityCount: number;
  nextShiftHours: number;
};
