/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  WeatherData,
  CityLocation,
  UserSettings,
  TempUnit,
  WindUnit,
  ThemeMode,
} from './types';
import { fetchWeatherData, reverseGeocode } from './services/weather';
import { DynamicBackground } from './components/DynamicBackground';
import { Navbar } from './components/Navbar';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { KeyMetricsGrid } from './components/KeyMetricsGrid';
import { HourlyForecastList } from './components/HourlyForecastList';
import { DailyForecastList } from './components/DailyForecastList';
import { WeatherCharts } from './components/WeatherCharts';
import { AIAssistant } from './components/AIAssistant';
import { SmartRecommendations } from './components/SmartRecommendations';
import { WeatherAlerts } from './components/WeatherAlerts';
import { FavoriteCitiesBar } from './components/FavoriteCitiesBar';
import { SettingsModal } from './components/SettingsModal';
import { Footer } from './components/Footer';
import { WeatherDashboardSkeleton } from './components/SkeletonLoaders';
import { AlertCircle, RefreshCw, Zap } from 'lucide-react';

// Default default city: Tokyo
const DEFAULT_CITY: CityLocation = {
  name: 'Tokyo',
  country: 'Japan',
  latitude: 35.6762,
  longitude: 139.6503,
  timezone: 'Asia/Tokyo',
};

const SETTINGS_KEY = 'weathervision_settings_v1';
const RECENT_KEY = 'weathervision_recent_v1';
const FAVORITES_KEY = 'weathervision_favorites_v1';

export default function App() {
  // Local storage state
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      tempUnit: 'C',
      windUnit: 'kmh',
      theme: 'dark',
      autoLocation: true,
    };
  });

  const [recentSearches, setRecentSearches] = useState<CityLocation[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [favorites, setFavorites] = useState<CityLocation[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [DEFAULT_CITY];
  });

  // App core state
  const [currentLocation, setCurrentLocation] = useState<CityLocation>(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Modals state
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {}
  }, [settings]);

  // Persist recent searches
  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentSearches));
    } catch (e) {}
  }, [recentSearches]);

  // Persist favorites
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (e) {}
  }, [favorites]);

  // Handle dark/light theme class on document documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (
      settings.theme === 'dark' ||
      (settings.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // Fetch Weather Data Function
  const loadWeather = useCallback(async (loc: CityLocation) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await fetchWeatherData(loc);
      setWeatherData(data);
      setCurrentLocation(loc);

      // Add to recent searches (keep unique max 8)
      setRecentSearches((prev) => {
        const filtered = prev.filter(
          (c) => !(c.name.toLowerCase() === loc.name.toLowerCase() && c.country === loc.country)
        );
        return [loc, ...filtered].slice(0, 8);
      });
    } catch (err: any) {
      console.error('Failed to load weather data:', err);
      setErrorMessage(
        err.message || 'Unable to connect to Open-Meteo weather network. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle "Use My Location"
  const handleUseMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setErrorMessage('Geolocation API is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        try {
          const loc = await reverseGeocode(lat, lon);
          await loadWeather({ ...loc, isLiveLocation: true });
        } catch (e) {
          await loadWeather({
            name: 'Current Location',
            country: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`,
            latitude: lat,
            longitude: lon,
            isLiveLocation: true,
          });
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        setIsLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMessage('Location access was denied. Showing weather for default city.');
        } else {
          setErrorMessage('Failed to detect current location coordinates. Please try searching for your city.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, [loadWeather]);

  // Initial load
  useEffect(() => {
    if (settings.autoLocation && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          try {
            const loc = await reverseGeocode(lat, lon);
            loadWeather({ ...loc, isLiveLocation: true });
          } catch {
            loadWeather(DEFAULT_CITY);
          }
        },
        () => {
          // If permission denied or timeout, fallback to default city
          loadWeather(DEFAULT_CITY);
        },
        { timeout: 5000 }
      );
    } else {
      loadWeather(DEFAULT_CITY);
    }
  }, []);

  // Favorite toggle for current city
  const isCurrentFavorite = favorites.some(
    (f) =>
      f.name.toLowerCase() === currentLocation.name.toLowerCase() &&
      f.country.toLowerCase() === currentLocation.country.toLowerCase()
  );

  const toggleFavoriteCurrent = () => {
    if (isCurrentFavorite) {
      setFavorites((prev) =>
        prev.filter(
          (f) =>
            !(
              f.name.toLowerCase() === currentLocation.name.toLowerCase() &&
              f.country.toLowerCase() === currentLocation.country.toLowerCase()
            )
        )
      );
    } else {
      setFavorites((prev) => [...prev, currentLocation]);
    }
  };

  const removeFavorite = (city: CityLocation) => {
    setFavorites((prev) =>
      prev.filter(
        (f) =>
          !(f.name.toLowerCase() === city.name.toLowerCase() && f.country === city.country)
      )
    );
  };

  const updateSettings = (newSet: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSet }));
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col relative font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Dynamic Animated Particle Atmosphere Background */}
      <DynamicBackground
        condition={weatherData?.current.conditionType || 'clear'}
        isDay={weatherData?.current.isDay ?? true}
        theme={settings.theme}
      />

      {/* Main Glass Navigation Header */}
      <Navbar
        tempUnit={settings.tempUnit}
        onToggleTempUnit={() =>
          updateSettings({ tempUnit: settings.tempUnit === 'C' ? 'F' : 'C' })
        }
        theme={settings.theme}
        onSelectTheme={(t) => updateSettings({ theme: t })}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        currentCity={currentLocation}
        isFavoriteCurrent={isCurrentFavorite}
        onToggleFavoriteCurrent={toggleFavoriteCurrent}
        onUseMyLocation={handleUseMyLocation}
        isLocating={isLocating}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 z-10">
        {/* Search Header Bar */}
        <div className="space-y-3">
          <SearchBar
            onSelectCity={(city) => loadWeather(city)}
            onUseMyLocation={handleUseMyLocation}
            isLocating={isLocating}
            recentSearches={recentSearches}
            onClearRecent={() => setRecentSearches([])}
            favorites={favorites}
          />
        </div>

        {/* Global Friendly Error Banner */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-500/50 backdrop-blur-xl text-rose-200 flex items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span className="text-xs sm:text-sm font-medium">{errorMessage}</span>
            </div>
            <button
              onClick={() => loadWeather(currentLocation)}
              className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl flex items-center gap-1 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry
            </button>
          </div>
        )}

        {/* Loading State or Weather Dashboard */}
        {isLoading ? (
          <WeatherDashboardSkeleton />
        ) : weatherData ? (
          <div className="space-y-8">
            {/* Active Weather Alerts if any */}
            <WeatherAlerts alerts={weatherData.alerts} />

            {/* Hero Weather Card */}
            <CurrentWeatherCard
              weather={weatherData}
              tempUnit={settings.tempUnit}
              windUnit={settings.windUnit}
              onToggleTempUnit={() =>
                updateSettings({ tempUnit: settings.tempUnit === 'C' ? 'F' : 'C' })
              }
            />

            {/* Weather AI Assistant */}
            <AIAssistant weather={weatherData} tempUnit={settings.tempUnit} />

            {/* Smart Action Recommendations */}
            <SmartRecommendations weather={weatherData} tempUnit={settings.tempUnit} />

            {/* 24-Hour Forecast Scrollable Bar */}
            <HourlyForecastList hourly={weatherData.hourly} tempUnit={settings.tempUnit} />

            {/* Detailed Key Metrics Grid */}
            <KeyMetricsGrid weather={weatherData} windUnit={settings.windUnit} />

            {/* Interactive Trend Charts */}
            <WeatherCharts
              hourly={weatherData.hourly}
              daily={weatherData.daily}
              tempUnit={settings.tempUnit}
              windUnit={settings.windUnit}
            />

            {/* 7-Day Forecast */}
            <DailyForecastList daily={weatherData.daily} tempUnit={settings.tempUnit} />
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <Footer onOpenSettings={() => setIsSettingsOpen(true)} />

      {/* Modals */}
      <FavoriteCitiesBar
        favorites={favorites}
        onSelectCity={(city) => loadWeather(city)}
        onRemoveFavorite={removeFavorite}
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
        onClearRecentSearches={() => setRecentSearches([])}
        onClearFavorites={() => setFavorites([])}
      />
    </div>
  );
}
