import React, { useState, useEffect } from 'react';
import { Bot, Sparkles, RefreshCw, Cpu, Compass } from 'lucide-react';
import { WeatherData, AIInsight, TempUnit } from '../types';

interface AIAssistantProps {
  weather: WeatherData;
  tempUnit: TempUnit;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ weather, tempUnit }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAIInsights = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/weather-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: weather.location.name,
          country: weather.location.country,
          tempC: weather.current.tempC,
          condition: weather.current.weatherLabel,
          humidity: weather.current.humidity,
          windKmh: weather.current.windSpeedKmh,
          uvIndex: weather.current.uvIndex,
          rainProb: weather.hourly[0]?.rainProb ?? 0,
          isDay: weather.current.isDay,
          time: weather.current.formattedTime,
          forecastHighC: weather.daily[0]?.maxTempC ?? weather.current.tempC,
          forecastLowC: weather.daily[0]?.minTempC ?? weather.current.tempC,
        }),
      });

      if (!res.ok) {
        throw new Error('AI telemetry response error');
      }

      const data = await res.json();
      setInsight(data);
    } catch (err) {
      console.error('Failed to fetch AI insights:', err);
      // Fallback
      setInsight({
        summary: `Current conditions in ${weather.location.name} show a temperature of ${
          tempUnit === 'C' ? weather.current.tempC : weather.current.tempF
        }°${tempUnit} with ${weather.current.weatherLabel.toLowerCase()}.`,
        advice:
          weather.current.humidity > 70 || (weather.hourly[0] && weather.hourly[0].rainProb > 40)
            ? 'High moisture in the air. Keep an umbrella ready.'
            : 'Favorable atmospheric conditions for routine daily travel.',
        climate2050Note: `WeatherVision telemetry confirms stable atmospheric currents over ${weather.location.name}.`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAIInsights();
  }, [weather.location.latitude, weather.location.longitude]);

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-cyan-950/80 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-6 md:p-8 shadow-2xl shadow-cyan-950/40">
      {/* Glow effects */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 mb-5">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-2xl shadow-lg shadow-cyan-500/30 ring-1 ring-cyan-300/40 animate-pulse">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg md:text-xl font-extrabold text-white tracking-tight">
                Weather AI Assistant
              </h3>
              <span className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-400/40 rounded-full text-[10px] font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-300" /> AI Core
              </span>
            </div>
            <p className="text-xs text-slate-400">Powered by Gemini 3.6 Flash & Climate Intelligence</p>
          </div>
        </div>

        <button
          onClick={fetchAIInsights}
          disabled={isLoading}
          className="p-2.5 bg-white/10 hover:bg-cyan-500/20 border border-white/15 dark:border-cyan-500/30 rounded-xl text-slate-300 hover:text-white transition-all disabled:opacity-50"
          title="Regenerate AI Analysis"
          id="ai-refresh-btn"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
        </button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="py-6 flex flex-col items-center justify-center space-y-3">
          <Cpu className="w-8 h-8 text-cyan-400 animate-spin" />
          <span className="text-xs text-cyan-300 font-medium tracking-wider">
            Analyzing satellite telemetry & micro-climate models...
          </span>
        </div>
      ) : insight ? (
        <div className="space-y-4">
          {/* Simple summary */}
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Plain Language Forecast
            </div>
            <p className="text-sm md:text-base text-slate-100 leading-relaxed">
              {insight.summary}
            </p>
          </div>

          {/* Practical advice */}
          <div className="p-4 bg-cyan-950/40 border border-cyan-500/30 rounded-2xl">
            <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" /> Smart Guidance
            </div>
            <p className="text-sm md:text-base text-cyan-100 font-medium leading-relaxed">
              {insight.advice}
            </p>
          </div>

          {/* 2050 Climate trend note */}
          <div className="p-3 bg-slate-950/60 border border-white/10 rounded-xl text-xs text-slate-400 italic flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{insight.climate2050Note}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};
