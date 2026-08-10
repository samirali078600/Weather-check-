import React from 'react';
import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  Sun,
  Cloud,
  CloudRain,
  Compass,
} from 'lucide-react';
import { WeatherData, TempUnit, WindUnit } from '../types';

interface KeyMetricsGridProps {
  weather: WeatherData;
  windUnit: WindUnit;
}

export const KeyMetricsGrid: React.FC<KeyMetricsGridProps> = ({
  weather,
  windUnit,
}) => {
  const { current } = weather;

  const windSpeed = windUnit === 'kmh' ? current.windSpeedKmh : current.windSpeedMph;
  const windLabel = windUnit === 'kmh' ? 'km/h' : 'mph';

  const visibility = windUnit === 'kmh' ? `${current.visibilityKm} km` : `${current.visibilityMiles} mi`;

  // UV index risk category
  const getUvCategory = (uv: number) => {
    if (uv <= 2) return { label: 'Low', color: 'text-green-400', bar: 'bg-green-400' };
    if (uv <= 5) return { label: 'Moderate', color: 'text-amber-300', bar: 'bg-amber-300' };
    if (uv <= 7) return { label: 'High', color: 'text-amber-500', bar: 'bg-amber-500' };
    if (uv <= 10) return { label: 'Very High', color: 'text-red-400', bar: 'bg-red-400' };
    return { label: 'Extreme', color: 'text-purple-400', bar: 'bg-purple-400' };
  };

  const uvInfo = getUvCategory(current.uvIndex);

  return (
    <div className="w-full space-y-4">
      <h3 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
        <Gauge className="w-5 h-5 text-cyan-400" />
        Detailed Atmospheric Metrics
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Humidity Card */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Humidity</span>
            <Droplets className="w-5 h-5 text-blue-400" />
          </div>

          <div className="my-3">
            <div className="text-3xl font-extrabold text-white">{current.humidity}%</div>
            <div className="text-xs text-slate-300 mt-1">
              {current.humidity > 70 ? 'High moisture level' : current.humidity < 30 ? 'Dry atmosphere' : 'Comfortable range'}
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-400 rounded-full transition-all duration-500"
              style={{ width: `${current.humidity}%` }}
            />
          </div>
        </div>

        {/* Wind Speed & Compass Card */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Wind Telemetry</span>
            <Wind className="w-5 h-5 text-cyan-400" />
          </div>

          <div className="my-3 flex items-center justify-between">
            <div>
              <div className="text-3xl font-extrabold text-white">
                {windSpeed} <span className="text-sm font-semibold text-cyan-400">{windLabel}</span>
              </div>
              <div className="text-xs text-slate-300 mt-1 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                Direction: <span className="font-bold text-white">{current.windDirectionCardinal} ({current.windDirectionDeg}°)</span>
              </div>
            </div>

            {/* Compass Dial Indicator */}
            <div className="relative w-12 h-12 rounded-full border border-cyan-500/30 bg-slate-900 flex items-center justify-center">
              <div
                className="w-1 h-5 bg-cyan-400 rounded-full origin-bottom transition-transform duration-700"
                style={{ transform: `rotate(${current.windDirectionDeg}deg)` }}
              />
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (current.windSpeedKmh / 80) * 100)}%` }}
            />
          </div>
        </div>

        {/* UV Index Card */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">UV Radiation</span>
            <Sun className="w-5 h-5 text-amber-400" />
          </div>

          <div className="my-3">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">{current.uvIndex}</span>
              <span className={`text-xs font-bold ${uvInfo.color}`}>{uvInfo.label}</span>
            </div>
            <div className="text-xs text-slate-300 mt-1">
              {current.uvIndex >= 6 ? 'Sun protection required' : 'Low sun hazard'}
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full ${uvInfo.bar} rounded-full transition-all duration-500`}
              style={{ width: `${Math.min(100, (current.uvIndex / 12) * 100)}%` }}
            />
          </div>
        </div>

        {/* Atmospheric Pressure */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Pressure</span>
            <Gauge className="w-5 h-5 text-indigo-400" />
          </div>

          <div className="my-3">
            <div className="text-3xl font-extrabold text-white">
              {current.pressureHpa} <span className="text-xs font-medium text-slate-400">hPa</span>
            </div>
            <div className="text-xs text-slate-300 mt-1">
              {current.pressureHpa > 1013 ? 'High pressure system' : 'Low pressure system'}
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, ((current.pressureHpa - 950) / 100) * 100)}%` }}
            />
          </div>
        </div>

        {/* Visibility Card */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Visibility</span>
            <Eye className="w-5 h-5 text-sky-400" />
          </div>

          <div className="my-3">
            <div className="text-3xl font-extrabold text-white">{visibility}</div>
            <div className="text-xs text-slate-300 mt-1">
              {current.visibilityKm >= 10 ? 'Clear line of sight' : 'Reduced atmospheric clarity'}
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (current.visibilityKm / 15) * 100)}%` }}
            />
          </div>
        </div>

        {/* Precipitation Card */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Precipitation</span>
            <CloudRain className="w-5 h-5 text-blue-400" />
          </div>

          <div className="my-3">
            <div className="text-3xl font-extrabold text-white">
              {current.precipitationMm} <span className="text-xs font-medium text-slate-400">mm</span>
            </div>
            <div className="text-xs text-slate-300 mt-1">
              {current.precipitationMm > 0 ? 'Active precipitation recorded' : 'Dry surface conditions'}
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, current.precipitationMm * 10)}%` }}
            />
          </div>
        </div>

        {/* Cloud Cover Card */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Cloud Density</span>
            <Cloud className="w-5 h-5 text-slate-300" />
          </div>

          <div className="my-3">
            <div className="text-3xl font-extrabold text-white">{current.cloudCoverPercent}%</div>
            <div className="text-xs text-slate-300 mt-1">
              {current.cloudCoverPercent > 60 ? 'Dense cloud canopy' : 'Scattered coverage'}
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-300 rounded-full transition-all duration-500"
              style={{ width: `${current.cloudCoverPercent}%` }}
            />
          </div>
        </div>

        {/* Daylight Solar Cycle Card */}
        <div className="bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-cyan-400/40 transition-colors">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Solar Cycle</span>
            <Sun className="w-5 h-5 text-amber-400" />
          </div>

          <div className="my-2 space-y-1">
            <div className="text-xs text-slate-300 flex justify-between">
              <span>Sunrise</span>
              <strong className="text-amber-300">{current.sunriseTime}</strong>
            </div>
            <div className="text-xs text-slate-300 flex justify-between">
              <span>Sunset</span>
              <strong className="text-indigo-300">{current.sunsetTime}</strong>
            </div>
          </div>

          <div className="w-full h-1.5 bg-gradient-to-r from-amber-400 via-cyan-400 to-indigo-500 rounded-full" />
        </div>
      </div>
    </div>
  );
};
