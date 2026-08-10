import React from 'react';
import { Star, MapPin, X, Trash2 } from 'lucide-react';
import { CityLocation } from '../types';

interface FavoriteCitiesBarProps {
  favorites: CityLocation[];
  onSelectCity: (city: CityLocation) => void;
  onRemoveFavorite: (city: CityLocation) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const FavoriteCitiesBar: React.FC<FavoriteCitiesBarProps> = ({
  favorites,
  onSelectCity,
  onRemoveFavorite,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-slate-900 border border-cyan-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <h3 className="text-lg font-bold text-white">Favorite Locations</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        {favorites.length === 0 ? (
          <div className="py-8 text-center text-slate-400 space-y-2">
            <Star className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm font-medium">No favorite cities saved yet.</p>
            <p className="text-xs text-slate-500">
              Click the star icon next to any location to save it here for quick access.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {favorites.map((city) => (
              <div
                key={`${city.latitude}-${city.longitude}`}
                className="p-3.5 bg-white/5 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/40 rounded-2xl flex items-center justify-between group transition-all"
              >
                <button
                  onClick={() => {
                    onSelectCity(city);
                    onClose();
                  }}
                  className="flex-1 text-left flex items-center gap-3"
                >
                  <MapPin className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="text-sm font-bold text-white group-hover:text-cyan-300">
                      {city.name}
                    </div>
                    <div className="text-xs text-slate-400">
                      {city.admin1 ? `${city.admin1}, ` : ''}
                      {city.country}
                    </div>
                  </div>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFavorite(city);
                  }}
                  className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/20 rounded-xl transition-colors"
                  title="Remove from favorites"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
