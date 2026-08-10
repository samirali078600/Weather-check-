import React from 'react';
import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudDrizzle,
  CloudLightning,
  CloudSnow,
  CloudFog,
  Wind,
  Droplets,
} from 'lucide-react';

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({
  code,
  isDay = true,
  className = 'w-8 h-8',
}) => {
  switch (code) {
    case 0:
      return isDay ? (
        <Sun className={`${className} text-amber-400 animate-spin-slow`} />
      ) : (
        <Moon className={`${className} text-cyan-300`} />
      );
    case 1:
    case 2:
      return isDay ? (
        <CloudSun className={`${className} text-amber-300`} />
      ) : (
        <CloudMoon className={`${className} text-sky-300`} />
      );
    case 3:
      return <Cloud className={`${className} text-slate-300`} />;
    case 45:
    case 48:
      return <CloudFog className={`${className} text-slate-400`} />;
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return <CloudDrizzle className={`${className} text-cyan-400`} />;
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
    case 80:
    case 81:
    case 82:
      return <CloudRain className={`${className} text-blue-400 animate-bounce-slow`} />;
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return <CloudSnow className={`${className} text-sky-200`} />;
    case 95:
    case 96:
    case 99:
      return <CloudLightning className={`${className} text-yellow-400 animate-pulse`} />;
    default:
      return <Cloud className={`${className} text-slate-300`} />;
  }
};
