import React from 'react';
import {
  Zap,
  Star,
  Settings,
  Sun,
  Moon,
  Monitor,
  Menu,
  X,
  Thermometer,
  Navigation,
  Loader2,
  Radio,
} from 'lucide-react';
import { TempUnit, ThemeMode, CityLocation } from '../types';

interface NavbarProps {
  tempUnit: TempUnit;
  onToggleTempUnit: () => void;
  theme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenSettings: () => void;
  currentCity?: CityLocation;
  isFavoriteCurrent?: boolean;
  onToggleFavoriteCurrent?: () => void;
  onUseMyLocation?: () => void;
  isLocating?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  tempUnit,
  onToggleTempUnit,
  theme,
  onSelectTheme,
  favoritesCount,
  onOpenFavorites,
  onOpenSettings,
  currentCity,
  isFavoriteCurrent,
  onToggleFavoriteCurrent,
  onUseMyLocation,
  isLocating = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/60 border-b border-white/10 dark:border-cyan-500/20 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 shadow-lg shadow-cyan-500/30 ring-1 ring-cyan-300/40 animate-pulse">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-cyan-300 via-white to-blue-400 bg-clip-text text-transparent tracking-tight">
              WeatherVision
            </span>
          </div>
        </div>

        {/* Desktop Navigation & Quick Actions */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Live Location Button */}
          {onUseMyLocation && (
            <button
              onClick={onUseMyLocation}
              disabled={isLocating}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 shadow-md ${
                currentCity?.isLiveLocation
                  ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300 shadow-emerald-500/20'
                  : 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 border-cyan-500/40 text-cyan-300'
              } disabled:opacity-50`}
              title="Detect and switch to your live GPS location"
              id="nav-live-location-btn"
            >
              {isLocating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
              ) : currentCity?.isLiveLocation ? (
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              ) : (
                <Navigation className="w-3.5 h-3.5 text-cyan-400" />
              )}
              <span>{currentCity?.isLiveLocation ? 'Live GPS Active' : 'Live Location'}</span>
            </button>
          )}

          {/* Toggle °C / °F */}
          <button
            onClick={onToggleTempUnit}
            className="px-3 py-1.5 bg-white/10 dark:bg-slate-900/60 hover:bg-cyan-500/20 border border-white/15 dark:border-cyan-500/30 rounded-xl text-xs font-bold text-white transition-all flex items-center space-x-1"
            title="Toggle Temperature Unit"
            id="unit-toggle-btn"
          >
            <Thermometer className="w-3.5 h-3.5 text-cyan-400" />
            <span>°{tempUnit}</span>
          </button>

          {/* Current City Favorite Button */}
          {currentCity && onToggleFavoriteCurrent && (
            <button
              onClick={onToggleFavoriteCurrent}
              className={`p-2 rounded-xl border transition-all ${
                isFavoriteCurrent
                  ? 'bg-amber-500/20 border-amber-400/60 text-amber-300 shadow-lg shadow-amber-500/20'
                  : 'bg-white/10 dark:bg-slate-900/60 border-white/15 dark:border-cyan-500/30 text-slate-300 hover:text-white'
              }`}
              title={isFavoriteCurrent ? 'Remove from favorites' : 'Save city to favorites'}
            >
              <Star
                className={`w-4 h-4 ${
                  isFavoriteCurrent ? 'fill-amber-400 text-amber-400' : ''
                }`}
              />
            </button>
          )}

          {/* Favorites Modal Button */}
          <button
            onClick={onOpenFavorites}
            className="px-3 py-1.5 bg-white/10 dark:bg-slate-900/60 hover:bg-cyan-500/20 border border-white/15 dark:border-cyan-500/30 rounded-xl text-xs font-semibold text-white transition-all flex items-center space-x-1.5"
            id="favorites-btn"
          >
            <Star className="w-3.5 h-3.5 text-amber-400" />
            <span>Favorites</span>
            {favoritesCount > 0 && (
              <span className="px-1.5 py-0.2 bg-cyan-500 text-slate-950 font-bold text-[10px] rounded-full">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Theme Selector */}
          <div className="flex bg-white/10 dark:bg-slate-900/60 border border-white/15 dark:border-cyan-500/30 rounded-xl p-1">
            <button
              onClick={() => onSelectTheme('dark')}
              className={`p-1.5 rounded-lg transition-all ${
                theme === 'dark' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
              title="Dark Mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onSelectTheme('light')}
              className={`p-1.5 rounded-lg transition-all ${
                theme === 'light' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
              title="Light Mode"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onSelectTheme('auto')}
              className={`p-1.5 rounded-lg transition-all ${
                theme === 'auto' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
              title="System Auto Theme"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Settings Modal Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 bg-white/10 dark:bg-slate-900/60 hover:bg-cyan-500/20 border border-white/15 dark:border-cyan-500/30 rounded-xl text-slate-300 hover:text-white transition-all"
            title="Open Settings"
            id="settings-btn"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={onToggleTempUnit}
            className="px-2.5 py-1 bg-white/10 border border-white/20 rounded-lg text-xs font-bold text-white"
          >
            °{tempUnit}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:bg-white/10 rounded-xl"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-2xl px-4 py-4 space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-white/10">
            <span className="text-xs font-semibold text-slate-400">Theme</span>
            <div className="flex space-x-1">
              <button
                onClick={() => onSelectTheme('dark')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  theme === 'dark' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 bg-white/10'
                }`}
              >
                Dark
              </button>
              <button
                onClick={() => onSelectTheme('light')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  theme === 'light' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 bg-white/10'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => onSelectTheme('auto')}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  theme === 'auto' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 bg-white/10'
                }`}
              >
                Auto
              </button>
            </div>
          </div>

          {onUseMyLocation && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onUseMyLocation();
              }}
              disabled={isLocating}
              className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 text-sm font-semibold text-cyan-300"
            >
              <span className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-cyan-400" /> Live GPS Location
              </span>
              <span className="text-xs text-cyan-400">
                {isLocating ? 'Detecting...' : currentCity?.isLiveLocation ? 'Active' : 'Detect'}
              </span>
            </button>
          )}

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenFavorites();
            }}
            className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white"
          >
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" /> Favorite Cities
            </span>
            <span className="text-xs text-cyan-400">{favoritesCount} saved</span>
          </button>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSettings();
            }}
            className="w-full flex items-center gap-2 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white"
          >
            <Settings className="w-4 h-4 text-cyan-400" /> Settings & Preferences
          </button>
        </div>
      )}
    </header>
  );
};
