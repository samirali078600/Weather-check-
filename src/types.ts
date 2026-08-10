export type TempUnit = 'C' | 'F';
export type WindUnit = 'kmh' | 'mph';
export type ThemeMode = 'dark' | 'light' | 'auto';

export interface WeatherUnits {
  tempUnit: TempUnit;
  windUnit: WindUnit;
}

export interface CityLocation {
  id?: number;
  name: string;
  country: string;
  countryCode?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  isLiveLocation?: boolean;
}

export interface HourlyForecastItem {
  time: string; // ISO string or formatted HH:mm
  timestamp: number;
  tempC: number;
  tempF: number;
  weatherCode: number;
  weatherLabel: string;
  rainProb: number;
  precipitation: number; // mm
  isDay: boolean;
  windSpeedKmh: number;
  uvIndex: number;
}

export interface DailyForecastItem {
  date: string; // YYYY-MM-DD
  dayName: string; // e.g. "Mon", "Tue"
  fullDateFormatted: string; // e.g. "Aug 10"
  weatherCode: number;
  weatherLabel: string;
  maxTempC: number;
  minTempC: number;
  maxTempF: number;
  minTempF: number;
  rainProbMax: number;
  precipitationSum: number;
  maxWindKmh: number;
  uvIndexMax: number;
  sunrise: string; // ISO or formatted
  sunset: string; // ISO or formatted
}

export interface WeatherAlert {
  id: string;
  title: string;
  description: string;
  severity: 'warning' | 'info' | 'danger';
  iconType: 'wind' | 'rain' | 'uv' | 'temp' | 'storm';
}

export interface WeatherData {
  location: CityLocation;
  current: {
    tempC: number;
    tempF: number;
    feelsLikeC: number;
    feelsLikeF: number;
    weatherCode: number;
    weatherLabel: string;
    conditionType: ConditionType;
    isDay: boolean;
    humidity: number;
    windSpeedKmh: number;
    windSpeedMph: number;
    windDirectionDeg: number;
    windDirectionCardinal: string;
    pressureHpa: number;
    uvIndex: number;
    visibilityKm: number;
    visibilityMiles: number;
    precipitationMm: number;
    cloudCoverPercent: number;
    sunriseTime: string;
    sunsetTime: string;
    formattedTime: string;
    formattedDate: string;
  };
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  alerts: WeatherAlert[];
}

export type ConditionType = 'clear' | 'cloudy' | 'rain' | 'thunderstorm' | 'snow' | 'fog';

export interface AIInsight {
  summary: string;
  advice: string;
  climate2050Note: string;
}

export interface UserSettings {
  tempUnit: TempUnit;
  windUnit: WindUnit;
  theme: ThemeMode;
  autoLocation: boolean;
}
