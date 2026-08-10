import React from 'react';

export const WeatherDashboardSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 animate-pulse">
      {/* Current weather card skeleton */}
      <div className="bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-6">
        <div className="flex justify-between items-start">
          <div className="space-y-3">
            <div className="h-8 w-48 bg-white/20 rounded-xl" />
            <div className="h-4 w-32 bg-white/10 rounded-lg" />
          </div>
          <div className="h-10 w-24 bg-white/20 rounded-full" />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-6">
            <div className="h-24 w-24 bg-white/20 rounded-full" />
            <div className="space-y-2">
              <div className="h-16 w-36 bg-white/20 rounded-2xl" />
              <div className="h-5 w-28 bg-white/10 rounded-lg" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
            <div className="h-16 w-32 bg-white/10 rounded-2xl" />
            <div className="h-16 w-32 bg-white/10 rounded-2xl" />
          </div>
        </div>
      </div>

      {/* Hourly forecast skeleton */}
      <div className="space-y-3">
        <div className="h-6 w-36 bg-white/20 rounded-lg" />
        <div className="flex space-x-4 overflow-hidden">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="min-w-[100px] h-32 bg-white/10 dark:bg-slate-900/40 rounded-2xl border border-white/10"
            />
          ))}
        </div>
      </div>

      {/* Grid metrics skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div
            key={i}
            className="h-32 bg-white/10 dark:bg-slate-900/40 rounded-2xl border border-white/10"
          />
        ))}
      </div>
    </div>
  );
};
