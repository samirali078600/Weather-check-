import React from 'react';
import { AlertTriangle, ShieldAlert, Wind, Droplets, Sun, Thermometer } from 'lucide-react';
import { WeatherAlert } from '../types';

interface WeatherAlertsProps {
  alerts: WeatherAlert[];
}

export const WeatherAlerts: React.FC<WeatherAlertsProps> = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="w-full space-y-3">
      {alerts.map((alert) => {
        const isDanger = alert.severity === 'danger';

        return (
          <div
            key={alert.id}
            className={`p-4 rounded-2xl border backdrop-blur-xl shadow-xl flex items-start gap-4 transition-all animate-pulse ${
              isDanger
                ? 'bg-rose-950/70 border-rose-500/60 text-rose-100 shadow-rose-950/40'
                : 'bg-amber-950/70 border-amber-500/60 text-amber-100 shadow-amber-950/40'
            }`}
          >
            <div
              className={`p-2.5 rounded-xl shrink-0 ${
                isDanger ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'
              }`}
            >
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm md:text-base tracking-wide uppercase">
                  {alert.title}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                    isDanger ? 'bg-rose-500 text-white' : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {alert.severity}
                </span>
              </div>
              <p className="text-xs md:text-sm mt-1 leading-relaxed opacity-90">
                {alert.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
