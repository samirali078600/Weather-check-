import React from 'react';
import { Calendar, Droplets, Wind, Sun } from 'lucide-react';
import { DailyForecastItem, TempUnit } from '../types';
import { WeatherIcon } from './WeatherIcons';

interface DailyForecastListProps {
  daily: DailyForecastItem[];
  tempUnit: TempUnit;
}

export const DailyForecastList: React.FC<DailyForecastListProps> = ({
  daily,
  tempUnit,
}) => {
  // Find global max and min across all 7 days for temperature bar scaling
  const allMax = Math.max(...daily.map((d) => (tempUnit === 'C' ? d.maxTempC : d.maxTempF)));
  const allMin = Math.min(...daily.map((d) => (tempUnit === 'C' ? d.minTempC : d.minTempF)));
  const range = Math.max(allMax - allMin, 1);

  return (
    <div className="w-full bg-slate-900/60 dark:bg-slate-950/70 backdrop-blur-xl border border-white/10 dark:border-cyan-500/20 rounded-3xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-cyan-400" />
          7-Day Weather Outlook
        </h3>
        <span className="text-xs text-slate-400">Weekly Telemetry</span>
      </div>

      <div className="space-y-3">
        {daily.map((day, idx) => {
          const max = tempUnit === 'C' ? day.maxTempC : day.maxTempF;
          const min = tempUnit === 'C' ? day.minTempC : day.minTempF;
          const isToday = idx === 0;

          // Bar calculations
          const minPercent = Math.max(0, Math.min(100, ((min - allMin) / range) * 100));
          const maxPercent = Math.max(0, Math.min(100, ((max - allMin) / range) * 100));
          const barWidth = Math.max(10, maxPercent - minPercent);

          return (
            <div
              key={day.date}
              className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-4 ${
                isToday
                  ? 'bg-cyan-500/10 border-cyan-400/50 shadow-md ring-1 ring-cyan-400/30'
                  : 'bg-white/5 hover:bg-white/10 border-white/10'
              }`}
            >
              {/* Day & Date */}
              <div className="w-full md:w-36 flex items-center justify-between md:justify-start gap-3">
                <div>
                  <div className={`font-bold text-sm md:text-base ${isToday ? 'text-cyan-300' : 'text-white'}`}>
                    {day.dayName}
                  </div>
                  <div className="text-xs text-slate-400">{day.fullDateFormatted}</div>
                </div>
                {isToday && (
                  <span className="px-2 py-0.5 bg-cyan-500 text-slate-950 font-extrabold text-[10px] rounded-full uppercase tracking-wider">
                    Today
                  </span>
                )}
              </div>

              {/* Weather Icon & Label */}
              <div className="flex items-center gap-3 w-full md:w-48">
                <WeatherIcon code={day.weatherCode} className="w-8 h-8" />
                <span className="text-xs md:text-sm font-medium text-slate-200 capitalize truncate">
                  {day.weatherLabel}
                </span>
              </div>

              {/* Rain Probability % */}
              <div className="flex items-center gap-1.5 text-xs text-blue-300 w-full md:w-24">
                <Droplets className="w-3.5 h-3.5 text-blue-400" />
                <span>{day.rainProbMax}% rain</span>
              </div>

              {/* Temperature Range Bar */}
              <div className="w-full md:w-64 flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-300 w-8 text-right">{min}°</span>
                <div className="relative flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="absolute h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-400 rounded-full"
                    style={{
                      left: `${minPercent}%`,
                      width: `${barWidth}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-extrabold text-white w-8">{max}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
