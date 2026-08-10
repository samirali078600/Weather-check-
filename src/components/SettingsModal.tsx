import React from 'react';
import {
  X,
  Settings,
  Thermometer,
  Wind,
  Sun,
  Moon,
  Monitor,
  Navigation,
  Trash2,
  Key,
  Database,
} from 'lucide-react';
import { TempUnit, WindUnit, ThemeMode, UserSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onClearRecentSearches: () => void;
  onClearFavorites: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onClearRecentSearches,
  onClearFavorites,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-slate-900 border border-cyan-500/30 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-cyan-500/20 rounded-xl text-cyan-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Application Settings</h3>
              <p className="text-xs text-slate-400">WeatherVision User Preferences</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-5 divide-y divide-white/10">
          {/* Temperature Unit */}
          <div className="pt-2 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-cyan-400" /> Temperature Unit
              </div>
              <div className="text-xs text-slate-400">Select preferred temperature scale</div>
            </div>
            <div className="flex bg-white/10 p-1 rounded-xl">
              <button
                onClick={() => onUpdateSettings({ tempUnit: 'C' })}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  settings.tempUnit === 'C' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                °C (Celsius)
              </button>
              <button
                onClick={() => onUpdateSettings({ tempUnit: 'F' })}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  settings.tempUnit === 'F' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                °F (Fahrenheit)
              </button>
            </div>
          </div>

          {/* Wind Speed Unit */}
          <div className="pt-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <Wind className="w-4 h-4 text-cyan-400" /> Wind Velocity Unit
              </div>
              <div className="text-xs text-slate-400">Select preferred wind speed measurement</div>
            </div>
            <div className="flex bg-white/10 p-1 rounded-xl">
              <button
                onClick={() => onUpdateSettings({ windUnit: 'kmh' })}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  settings.windUnit === 'kmh' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                km/h
              </button>
              <button
                onClick={() => onUpdateSettings({ windUnit: 'mph' })}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  settings.windUnit === 'mph' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                mph
              </button>
            </div>
          </div>

          {/* Theme Preference */}
          <div className="pt-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-400" /> Interface Theme
              </div>
              <div className="text-xs text-slate-400">Glassmorphism theme visual style</div>
            </div>
            <div className="flex bg-white/10 p-1 rounded-xl">
              <button
                onClick={() => onUpdateSettings({ theme: 'dark' })}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  settings.theme === 'dark' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                <Moon className="w-3 h-3" /> Dark
              </button>
              <button
                onClick={() => onUpdateSettings({ theme: 'light' })}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  settings.theme === 'light' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                <Sun className="w-3 h-3" /> Light
              </button>
              <button
                onClick={() => onUpdateSettings({ theme: 'auto' })}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  settings.theme === 'auto' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                <Monitor className="w-3 h-3" /> Auto
              </button>
            </div>
          </div>

          {/* Auto Location on Start */}
          <div className="pt-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <Navigation className="w-4 h-4 text-cyan-400" /> Auto Detect Geolocation
              </div>
              <div className="text-xs text-slate-400">Request browser location on initial launch</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoLocation}
                onChange={(e) => onUpdateSettings({ autoLocation: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500" />
            </label>
          </div>

          {/* Data Cleanup Actions */}
          <div className="pt-4 space-y-3">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Local Storage Management
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={onClearRecentSearches}
                className="px-3.5 py-2 bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/50 rounded-xl text-xs font-semibold text-slate-300 hover:text-rose-300 transition-all flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Recent Searches
              </button>
              <button
                onClick={onClearFavorites}
                className="px-3.5 py-2 bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/50 rounded-xl text-xs font-semibold text-slate-300 hover:text-rose-300 transition-all flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Favorite Cities
              </button>
            </div>
          </div>

          {/* Gemini AI Config info */}
          <div className="pt-4 p-4 bg-cyan-950/30 border border-cyan-500/30 rounded-2xl text-xs space-y-2">
            <div className="font-bold text-cyan-300 flex items-center gap-2">
              <Key className="w-4 h-4 text-cyan-400" /> Gemini AI Integration Status
            </div>
            <p className="text-slate-300 leading-relaxed">
              WeatherVision uses server-side Gemini 3.6 Flash for intelligent climate summaries. API keys are securely managed via the platform's <strong>Settings &gt; Secrets</strong> panel.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
