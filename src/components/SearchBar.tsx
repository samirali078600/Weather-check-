import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Loader2, Navigation, History, Star, MapPin } from 'lucide-react';
import { CityLocation } from '../types';
import { searchCities } from '../services/weather';

interface SearchBarProps {
  onSelectCity: (city: CityLocation) => void;
  onUseMyLocation: () => void;
  isLocating?: boolean;
  recentSearches: CityLocation[];
  onClearRecent: () => void;
  favorites: CityLocation[];
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectCity,
  onUseMyLocation,
  isLocating = false,
  recentSearches,
  onClearRecent,
  favorites,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<CityLocation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced autocomplete API search
  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setSuggestions([]);
      setErrorMessage(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    const timer = setTimeout(async () => {
      try {
        const results = await searchCities(query);
        setSuggestions(results);
        if (results.length === 0) {
          setErrorMessage(`No matching cities found for "${query}"`);
        }
      } catch (err) {
        setErrorMessage('Failed to search cities. Please check network.');
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (city: CityLocation) => {
    onSelectCity(city);
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && suggestions.length > 0) {
      handleSelect(suggestions[0]);
    }
  };

  const isFavorite = (city: CityLocation) => {
    return favorites.some(
      (f) =>
        f.name.toLowerCase() === city.name.toLowerCase() &&
        f.country.toLowerCase() === city.country.toLowerCase()
    );
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto z-30">
      <div className="relative flex items-center">
        {/* Search Input Container */}
        <div className="relative flex-1 flex items-center bg-white/10 dark:bg-slate-900/60 backdrop-blur-xl border border-white/20 dark:border-cyan-500/30 rounded-2xl shadow-lg shadow-cyan-950/20 focus-within:ring-2 focus-within:ring-cyan-400 focus-within:border-cyan-400 transition-all duration-300">
          <div className="pl-4 text-cyan-400 dark:text-cyan-300">
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search city or location (e.g. Tokyo, Paris, New York)..."
            className="w-full py-3.5 pl-3 pr-10 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 text-sm md:text-base focus:outline-none"
            id="city-search-input"
          />

          {query && (
            <button
              onClick={() => {
                setQuery('');
                setSuggestions([]);
              }}
              className="pr-3 text-slate-400 hover:text-white transition-colors"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Use My Location Button */}
        <button
          onClick={onUseMyLocation}
          disabled={isLocating}
          className="ml-2 px-4 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm rounded-2xl shadow-lg shadow-cyan-500/20 active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap disabled:opacity-50"
          title="Use current location"
        >
          {isLocating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Navigation className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">My Location</span>
        </button>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-slate-900/95 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden divide-y divide-white/10 max-h-96 overflow-y-auto">
          {/* Autocomplete Suggestions */}
          {suggestions.length > 0 && (
            <div className="py-2">
              <div className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Matching Locations
              </div>
              {suggestions.map((city) => (
                <button
                  key={`${city.latitude}-${city.longitude}-${city.id}`}
                  onClick={() => handleSelect(city)}
                  className="w-full px-4 py-2.5 text-left hover:bg-cyan-500/20 flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="text-sm font-medium text-white group-hover:text-cyan-300">
                        {city.name}
                      </div>
                      <div className="text-xs text-slate-400">
                        {city.admin1 ? `${city.admin1}, ` : ''}
                        {city.country}
                      </div>
                    </div>
                  </div>
                  {isFavorite(city) && (
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* No results error */}
          {errorMessage && query.trim().length >= 2 && !isLoading && (
            <div className="px-4 py-3 text-sm text-slate-400 italic">
              {errorMessage}
            </div>
          )}

          {/* Recent Searches */}
          {!query && recentSearches.length > 0 && (
            <div className="py-2">
              <div className="px-4 py-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span className="flex items-center gap-1">
                  <History className="w-3.5 h-3.5 text-cyan-400" /> Recent Searches
                </span>
                <button
                  onClick={onClearRecent}
                  className="text-cyan-400 hover:underline capitalize font-normal text-[11px]"
                >
                  Clear
                </button>
              </div>
              <div className="px-3 py-2 flex flex-wrap gap-2">
                {recentSearches.map((city) => (
                  <button
                    key={`recent-${city.latitude}-${city.longitude}`}
                    onClick={() => handleSelect(city)}
                    className="px-3 py-1.5 bg-white/10 hover:bg-cyan-500/30 border border-white/10 rounded-xl text-xs text-slate-200 hover:text-cyan-200 transition-all flex items-center gap-1.5"
                  >
                    <MapPin className="w-3 h-3 text-cyan-400" />
                    <span>{city.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
