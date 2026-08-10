import React from 'react';
import {
  MapPin,
  Clock,
  Calendar,
  Thermometer,
  Wind,
  Droplets,
  Eye,
  Sun,
  Compass,
  Zap,
  Navigation,
  Radio,
} from 'lucide-react';
import { WeatherData, TempUnit, WindUnit } from '../types';
import { WeatherIcon } from './WeatherIcons';

interface CurrentWeatherCardProps {
  weather: WeatherData;
  tempUnit: TempUnit;
  windUnit: WindUnit;
  onToggleTempUnit: () => void;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  weather,
  tempUnit,
  windUnit,
  onToggleTempUnit,
}) => {
  const { current, location, daily } = weather;

  const temp = tempUnit === 'C' ? current.tempC : current.tempF;
  const feelsLike = tempUnit === 'C' ? current.feelsLikeC : current.feelsLikeF;

  const todayHigh = daily[0]
    ? tempUnit === 'C'
      ? daily[0].maxTempC
      : daily[0].maxTempF
    : temp;
  const todayLow = daily[0]
    ? tempUnit === 'C'
      ? daily[0].minTempC
      : daily[0].minTempF
    : temp;

  const windSpeed = windUnit === 'kmh' ? current.windSpeedKmh : current.windSpeedMph;
  const windLabel = windUnit === 'kmh' ? 'km/h' : 'mph';

  const visibility = windUnit === 'kmh' ? `${current.visibilityKm} km` : `${current.visibilityMiles} mi`;

  return (
    <div className="relative w-full overflow-hidden bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-2xl border border-white/20 dark:border-cyan-500/30 rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/50 transition-all duration-500 hover:border-cyan-400/50">
      {/* Background Holographic Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Row: City, Country, Date, Unit toggle */}
      <div className="relative z-10 flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <div className="flex items-center flex-wrap gap-2 text-cyan-400 font-medium text-sm md:text-base">
            <MapPin className="w-4 h-4 animate-bounce" />
            <span className="font-bold text-white text-base md:text-lg">
              {location.name}
              {location.admin1 ? `, ${location.admin1}` : ''}
            </span>
            <span className="text-slate-400 font-normal">({location.country})</span>

            {location.isLiveLocation && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 shadow-md shadow-emerald-500/20 animate-pulse">
                <Radio className="w-3 h-3 text-emerald-400" />
                <span>LIVE GPS ({location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}°)</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 mt-1.5 text-xs md:text-sm text-slate-300">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              {current.formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              {current.formattedTime}
            </span>
          </div>
        </div>

        {/* °C / °F Unit Pill Switch */}
        <button
          onClick={onToggleTempUnit}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-white/10 dark:bg-cyan-950/60 border border-white/20 dark:border-cyan-500/40 rounded-full text-xs font-bold text-white hover:border-cyan-300 hover:bg-cyan-500/20 active:scale-95 transition-all shadow-md"
          id="hero-unit-toggle"
        >
          <Thermometer className="w-4 h-4 text-cyan-400" />
          <span>Switch to °{tempUnit === 'C' ? 'F' : 'C'}</span>
        </button>
      </div>

      {/* Main Temp & Condition Showcase */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-white/10 pb-8 mb-6">
        <div className="flex items-center gap-6">
          {/* Animated Weather Icon */}
          <div className="relative p-4 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 shadow-xl shadow-cyan-950/30 flex items-center justify-center">
            <WeatherIcon
              code={current.weatherCode}
              isDay={current.isDay}
              className="w-20 h-20 md:w-24 md:h-24 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]"
            />
          </div>

          <div>
            <div className="flex items-baseline font-black tracking-tight text-white drop-shadow-md">
              <span className="text-6xl md:text-7xl lg:text-8xl">{temp}</span>
              <span className="text-3xl md:text-4xl text-cyan-400 ml-1">°{tempUnit}</span>
            </div>
            <div className="text-lg md:text-xl font-semibold text-cyan-200 mt-1 capitalize">
              {current.weatherLabel}
            </div>
            <div className="text-xs md:text-sm text-slate-300 mt-0.5">
              Feels like <span className="font-semibold text-white">{feelsLike}°{tempUnit}</span>
            </div>
          </div>
        </div>

        {/* High/Low & Quick Telemetry Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">High / Low</div>
            <div className="text-sm md:text-base font-bold text-white mt-1">
              <span className="text-amber-400">{todayHigh}°</span> / <span className="text-cyan-400">{todayLow}°</span>
            </div>
          </div>

          <div className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Wind</div>
            <div className="text-sm md:text-base font-bold text-white mt-1 flex items-center justify-center gap-1">
              <Wind className="w-3.5 h-3.5 text-cyan-400" />
              {windSpeed} {windLabel}
            </div>
          </div>

          <div className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Humidity</div>
            <div className="text-sm md:text-base font-bold text-white mt-1 flex items-center justify-center gap-1">
              <Droplets className="w-3.5 h-3.5 text-blue-400" />
              {current.humidity}%
            </div>
          </div>

          <div className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">UV Index</div>
            <div className="text-sm md:text-base font-bold text-amber-300 mt-1 flex items-center justify-center gap-1">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              {current.uvIndex}
            </div>
          </div>

          <div className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Pressure</div>
            <div className="text-sm md:text-base font-bold text-white mt-1">
              {current.pressureHpa} hPa
            </div>
          </div>

          <div className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-3 text-center">
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Visibility</div>
            <div className="text-sm md:text-base font-bold text-white mt-1 flex items-center justify-center gap-1">
              <Eye className="w-3.5 h-3.5 text-cyan-300" />
              {visibility}
            </div>
          </div>
        </div>
      </div>

      {/* Sunrise & Sunset Futuristic Timeline */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm text-slate-300">
        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-400/30 px-4 py-2 rounded-xl">
          <Sun className="w-4 h-4 text-amber-400" />
          <span>Sunrise: <strong className="text-white">{current.sunriseTime}</strong></span>
        </div>

        <div className="flex-1 hidden md:block h-0.5 bg-gradient-to-r from-amber-400/30 via-cyan-400/50 to-indigo-500/30 rounded-full" />

        <div className="flex items-center gap-2 bg-indigo-500/10 border border-indigo-400/30 px-4 py-2 rounded-xl">
          <Sun className="w-4 h-4 text-indigo-400" />
          <span>Sunset: <strong className="text-white">{current.sunsetTime}</strong></span>
        </div>
      </div>
    </div>
  );
};
