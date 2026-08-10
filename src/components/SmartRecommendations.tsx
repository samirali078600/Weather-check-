import React from 'react';
import {
  Umbrella,
  Shirt,
  Glasses,
  Droplet,
  Sun,
  Car,
  CloudRain,
  ShieldAlert,
} from 'lucide-react';
import { WeatherData, TempUnit } from '../types';

interface SmartRecommendationsProps {
  weather: WeatherData;
  tempUnit: TempUnit;
}

interface RecItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  active: boolean;
  colorClass: string;
}

export const SmartRecommendations: React.FC<SmartRecommendationsProps> = ({
  weather,
  tempUnit,
}) => {
  const { current, hourly } = weather;

  const isRainy =
    current.conditionType === 'rain' ||
    current.conditionType === 'thunderstorm' ||
    (hourly[0] && hourly[0].rainProb > 30) ||
    current.precipitationMm > 0;

  const isCold = current.tempC < 15;
  const isHot = current.tempC > 28;
  const isHighUv = current.uvIndex >= 6;
  const isModerateUv = current.uvIndex >= 3;
  const isLowVisibility = current.visibilityKm < 3 || current.conditionType === 'fog' || current.conditionType === 'thunderstorm';

  const recommendations: RecItem[] = [
    {
      icon: <Umbrella className="w-5 h-5 text-cyan-400" />,
      title: 'Carry an Umbrella',
      desc: 'High probability of precipitation or active rainfall detected.',
      active: isRainy,
      colorClass: 'border-cyan-500/40 bg-cyan-950/30 text-cyan-200',
    },
    {
      icon: <Shirt className="w-5 h-5 text-indigo-400" />,
      title: 'Wear Warm Layers / Jacket',
      desc: `Current temperature is ${tempUnit === 'C' ? current.tempC : current.tempF}°${tempUnit}. Stay warm outdoors.`,
      active: isCold,
      colorClass: 'border-indigo-500/40 bg-indigo-950/30 text-indigo-200',
    },
    {
      icon: <Glasses className="w-5 h-5 text-amber-300" />,
      title: 'Sunglasses Recommended',
      desc: 'Bright solar glare or moderate UV index level.',
      active: isModerateUv && current.isDay,
      colorClass: 'border-amber-500/40 bg-amber-950/30 text-amber-200',
    },
    {
      icon: <Sun className="w-5 h-5 text-amber-400" />,
      title: 'Apply Sunscreen',
      desc: `UV index is ${current.uvIndex}. Protect skin against UV exposure.`,
      active: isHighUv && current.isDay,
      colorClass: 'border-amber-400/50 bg-amber-950/40 text-amber-200',
    },
    {
      icon: <Droplet className="w-5 h-5 text-blue-400" />,
      title: 'Stay Hydrated',
      desc: 'Warm conditions require increased fluid intake.',
      active: isHot,
      colorClass: 'border-blue-500/40 bg-blue-950/30 text-blue-200',
    },
    {
      icon: <Car className="w-5 h-5 text-rose-400" />,
      title: 'Drive Carefully',
      desc: 'Visibility is reduced due to rain, fog, or thunderstorm activity.',
      active: isLowVisibility,
      colorClass: 'border-rose-500/40 bg-rose-950/30 text-rose-200',
    },
  ];

  const activeRecs = recommendations.filter((r) => r.active);

  if (activeRecs.length === 0) {
    // Default fallback recommendation when weather is perfectly neutral
    activeRecs.push({
      icon: <Sun className="w-5 h-5 text-cyan-400" />,
      title: 'Enjoy Outdoor Activities',
      desc: 'Atmospheric conditions are pleasant and mild. Ideal weather conditions.',
      active: true,
      colorClass: 'border-cyan-500/40 bg-cyan-950/30 text-cyan-200',
    });
  }

  return (
    <div className="w-full space-y-3">
      <h3 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
        <ShieldAlert className="w-5 h-5 text-cyan-400" />
        Smart Action Recommendations
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {activeRecs.map((rec, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl border backdrop-blur-xl shadow-lg transition-all hover:scale-[1.02] flex items-start gap-3.5 ${rec.colorClass}`}
          >
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/10 shrink-0">
              {rec.icon}
            </div>
            <div>
              <div className="text-sm font-bold text-white">{rec.title}</div>
              <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">{rec.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
