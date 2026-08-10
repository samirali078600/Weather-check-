import React, { useState } from 'react';
import { Zap, ExternalLink, ShieldCheck, Info, Settings, Heart } from 'lucide-react';

interface FooterProps {
  onOpenSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSettings }) => {
  const [showAbout, setShowAbout] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <footer className="w-full mt-16 border-t border-white/10 dark:border-cyan-500/20 bg-slate-950/80 backdrop-blur-2xl py-10 px-4 sm:px-6 lg:px-8 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-md">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>WeatherVision</span>
              <span className="text-[10px] text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-400/30">
                v2.0
              </span>
            </div>
            <p className="text-slate-400 text-[11px] mt-0.5">
              Futuristic Climate Intelligence & Weather Dashboard
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-300">
          <button
            onClick={() => setShowAbout(true)}
            className="hover:text-cyan-300 transition-colors flex items-center gap-1"
          >
            <Info className="w-3.5 h-3.5 text-cyan-400" /> About
          </button>

          <button
            onClick={() => setShowPrivacy(true)}
            className="hover:text-cyan-300 transition-colors flex items-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Privacy
          </button>

          <button
            onClick={onOpenSettings}
            className="hover:text-cyan-300 transition-colors flex items-center gap-1"
          >
            <Settings className="w-3.5 h-3.5 text-cyan-400" /> Settings
          </button>

          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition-colors flex items-center gap-1 text-cyan-400 font-medium"
          >
            <span>Powered by Open-Meteo</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-slate-400 text-[11px]">
          <div>Weather data standard provided by Open-Meteo API.</div>
          <div className="mt-0.5 text-slate-400">
            Designed for high performance & responsive mobile usability.
          </div>
        </div>
      </div>

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900 border border-cyan-500/30 rounded-3xl p-6 space-y-4 text-slate-200">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" /> About WeatherVision
            </h4>
            <p className="text-xs leading-relaxed">
              WeatherVision is a next-generation weather application featuring real-time atmospheric data, dynamic weather particle visualizers, 7-day telemetry, and Gemini AI climate summaries.
            </p>
            <p className="text-xs text-slate-400">
              Built with React, TypeScript, Tailwind CSS, Recharts, and Open-Meteo API.
            </p>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowAbout(false)}
                className="px-4 py-2 bg-cyan-500 text-slate-950 font-bold text-xs rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900 border border-cyan-500/30 rounded-3xl p-6 space-y-4 text-slate-200">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" /> Privacy & Local Data Policy
            </h4>
            <p className="text-xs leading-relaxed">
              WeatherVision respects user privacy. Your location data is requested purely in-browser for local weather fetching and is never stored on remote servers.
            </p>
            <p className="text-xs leading-relaxed">
              User settings, recent searches, and favorite cities are persisted locally in your browser's localStorage.
            </p>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowPrivacy(false)}
                className="px-4 py-2 bg-cyan-500 text-slate-950 font-bold text-xs rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
