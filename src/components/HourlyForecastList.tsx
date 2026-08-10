import React from 'react';
import { Clock, Droplets, CloudRain } from 'lucide-react';
import { HourlyForecastItem, TempUnit } from '../types';
import { WeatherIcon } from './WeatherIcons';

interface HourlyForecastListProps {
  hourly: HourlyForecastItem[];
  tempUnit: TempUnit;
}

export const HourlyForecastList: React.FC<HourlyForecastListProps> = ({
  hourly,
  tempUnit,
}) => {
  return (
    <div className="w-full bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-3xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-cyan-400" />
          Hourly Forecast (Next 24 Hours)
        </h3>
        <span className="text-xs text-slate-400">Scroll horizontally →</span>
      </div>

      <div className="flex space-x-3 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-cyan-500/30 scrollbar-track-transparent">
        {hourly.map((item, index) => {
          const temp = tempUnit === 'C' ? item.tempC : item.tempF;
          const isNow = index === 0;

          return (
            <div
              key={`${item.timestamp}-${index}`}
              className={`min-w-[110px] flex-1 flex flex-col items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                isNow
                  ? 'bg-gradient-to-b from-cyan-500/30 via-blue-600/20 to-slate-900/80 border-cyan-400 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-300/50 scale-105'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 dark:border-white/5'
              }`}
            >
              {/* Hour Label */}
              <span className={`text-xs font-semibold ${isNow ? 'text-cyan-300 font-bold' : 'text-slate-300'}`}>
                {isNow ? 'Now' : item.time}
              </span>

              {/* Weather Icon */}
              <div className="my-3">
                <WeatherIcon code={item.weatherCode} isDay={item.isDay} className="w-9 h-9" />
              </div>

              {/* Temperature */}
              <span className="text-lg font-extrabold text-white">
                {temp}°<span className="text-xs text-cyan-300 font-normal">{tempUnit}</span>
              </span>

              {/* Rain probability / Precipitation */}
              <div className="mt-2 text-[11px] flex items-center gap-1 text-slate-300">
                <Droplets className="w-3 h-3 text-blue-400" />
                <span>{item.rainProb}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
