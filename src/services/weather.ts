import { CityLocation, WeatherData, ConditionType, WeatherAlert } from '../types';

// WMO Code interpreter
export function interpretWMOCode(code: number, isDay = true): { label: string; conditionType: ConditionType } {
  switch (code) {
    case 0:
      return { label: isDay ? 'Clear Sky' : 'Clear Night', conditionType: 'clear' };
    case 1:
      return { label: 'Mainly Clear', conditionType: 'clear' };
    case 2:
      return { label: 'Partly Cloudy', conditionType: 'cloudy' };
    case 3:
      return { label: 'Overcast', conditionType: 'cloudy' };
    case 45:
    case 48:
      return { label: 'Foggy Atmosphere', conditionType: 'fog' };
    case 51:
    case 53:
    case 55:
      return { label: 'Light Drizzle', conditionType: 'rain' };
    case 56:
    case 57:
      return { label: 'Freezing Drizzle', conditionType: 'rain' };
    case 61:
      return { label: 'Slight Rain', conditionType: 'rain' };
    case 63:
      return { label: 'Moderate Rain', conditionType: 'rain' };
    case 65:
      return { label: 'Heavy Downpour', conditionType: 'rain' };
    case 66:
    case 67:
      return { label: 'Freezing Rain', conditionType: 'rain' };
    case 71:
      return { label: 'Slight Snowfall', conditionType: 'snow' };
    case 73:
      return { label: 'Moderate Snowfall', conditionType: 'snow' };
    case 75:
      return { label: 'Heavy Snowstorm', conditionType: 'snow' };
    case 77:
      return { label: 'Snow Grains', conditionType: 'snow' };
    case 80:
    case 81:
    case 82:
      return { label: 'Rain Showers', conditionType: 'rain' };
    case 85:
    case 86:
      return { label: 'Snow Showers', conditionType: 'snow' };
    case 95:
      return { label: 'Thunderstorm', conditionType: 'thunderstorm' };
    case 96:
    case 99:
      return { label: 'Severe Thunderstorm & Hail', conditionType: 'thunderstorm' };
    default:
      return { label: 'Variable Conditions', conditionType: 'cloudy' };
  }
}

export function degreesToCardinal(deg: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return directions[index];
}

export function cToF(c: number): number {
  return Math.round((c * 9) / 5 + 32);
}

export function kmhToMph(kmh: number): number {
  return Math.round(kmh * 0.621371);
}

// Search cities using Open-Meteo Geocoding API
export async function searchCities(query: string): Promise<CityLocation[]> {
  if (!query || query.trim().length < 2) return [];

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query.trim()
  )}&count=10&language=en&format=json`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch city search results.');
  }

  const data = await res.json();
  if (!data.results || !Array.isArray(data.results)) {
    return [];
  }

  return data.results.map((item: any) => ({
    id: item.id,
    name: item.name,
    country: item.country || '',
    countryCode: item.country_code || '',
    admin1: item.admin1 || '',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone || 'auto',
  }));
}

// Reverse Geocoding or fallback city name lookup
export async function reverseGeocode(lat: number, lon: number): Promise<CityLocation> {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        const item = data.results[0];
        return {
          id: item.id,
          name: item.name,
          country: item.country || '',
          admin1: item.admin1 || '',
          latitude: lat,
          longitude: lon,
          timezone: item.timezone || 'auto',
        };
      }
    }
  } catch (e) {
    console.warn('Reverse geocoding failed, fallback to lat/lon label', e);
  }

  return {
    name: 'Current Location',
    country: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`,
    latitude: lat,
    longitude: lon,
  };
}

// Fetch complete weather data from Open-Meteo API
export async function fetchWeatherData(location: CityLocation): Promise<WeatherData> {
  const { latitude, longitude } = location;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,weather_code,surface_pressure,visibility,wind_speed_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Weather Vision relay failed to fetch remote climate telemetry.');
  }

  const data = await res.json();

  const current = data.current;
  const hourly = data.hourly;
  const daily = data.daily;

  const isDay = current.is_day === 1;
  const code = current.weather_code ?? 0;
  const { label: weatherLabel, conditionType } = interpretWMOCode(code, isDay);

  const tempC = Math.round(current.temperature_2m);
  const tempF = cToF(tempC);
  const feelsLikeC = Math.round(current.apparent_temperature ?? tempC);
  const feelsLikeF = cToF(feelsLikeC);

  const humidity = current.relative_humidity_2m ?? 0;
  const windSpeedKmh = Math.round(current.wind_speed_10m ?? 0);
  const windSpeedMph = kmhToMph(windSpeedKmh);
  const windDirDeg = current.wind_direction_10m ?? 0;
  const windDirCardinal = degreesToCardinal(windDirDeg);
  const pressureHpa = Math.round(current.surface_pressure ?? 1013);

  // Hourly UV and Visibility for current time slot
  const currentIsoHour = current.time ? current.time.slice(0, 13) : '';
  let currentUv = 0;
  let currentVisibilityMeters = 10000;
  let currentCloudCover = 20;

  if (hourly && hourly.time) {
    const matchIndex = hourly.time.findIndex((t: string) => t.startsWith(currentIsoHour));
    const idx = matchIndex >= 0 ? matchIndex : 0;
    currentUv = hourly.uv_index ? hourly.uv_index[idx] ?? 0 : 0;
    currentVisibilityMeters = hourly.visibility ? hourly.visibility[idx] ?? 10000 : 10000;
  }

  const visibilityKm = Math.round((currentVisibilityMeters / 1000) * 10) / 10;
  const visibilityMiles = Math.round((visibilityKm * 0.621371) * 10) / 10;

  // Formatting date/time
  const now = new Date();
  const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  const formattedDate = now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

  // Sunrise/Sunset formatting
  let sunriseTime = '06:00 AM';
  let sunsetTime = '07:30 PM';
  if (daily && daily.sunrise && daily.sunrise[0]) {
    const srDate = new Date(daily.sunrise[0]);
    sunriseTime = srDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  }
  if (daily && daily.sunset && daily.sunset[0]) {
    const ssDate = new Date(daily.sunset[0]);
    sunsetTime = ssDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  // Parse Hourly Forecast (next 24 hours)
  const hourlyList = [];
  if (hourly && hourly.time) {
    const nowTimestamp = Date.now();
    let count = 0;
    for (let i = 0; i < hourly.time.length && count < 24; i++) {
      const itemTime = new Date(hourly.time[i]);
      // Show from current hour onwards
      if (itemTime.getTime() >= nowTimestamp - 3600000) {
        const itemCode = hourly.weather_code ? hourly.weather_code[i] ?? 0 : 0;
        const itemTempC = Math.round(hourly.temperature_2m[i]);
        const itemUv = hourly.uv_index ? hourly.uv_index[i] ?? 0 : 0;

        // Is day calculation based on hour (roughly 6am to 8pm)
        const hourNum = itemTime.getHours();
        const itemIsDay = hourNum >= 6 && hourNum <= 20;

        const { label: itemLabel } = interpretWMOCode(itemCode, itemIsDay);

        hourlyList.push({
          time: itemTime.toLocaleTimeString([], { hour: 'numeric', hour12: true }),
          timestamp: itemTime.getTime(),
          tempC: itemTempC,
          tempF: cToF(itemTempC),
          weatherCode: itemCode,
          weatherLabel: itemLabel,
          rainProb: hourly.precipitation_probability ? hourly.precipitation_probability[i] ?? 0 : 0,
          precipitation: hourly.precipitation ? Math.round((hourly.precipitation[i] ?? 0) * 10) / 10 : 0,
          isDay: itemIsDay,
          windSpeedKmh: Math.round(hourly.wind_speed_10m ? hourly.wind_speed_10m[i] ?? 0 : 0),
          uvIndex: itemUv,
        });
        count++;
      }
    }
  }

  // Parse Daily Forecast (7 Days)
  const dailyList = [];
  if (daily && daily.time) {
    for (let i = 0; i < Math.min(daily.time.length, 7); i++) {
      const dDate = new Date(daily.time[i] + 'T00:00:00');
      const dayName = i === 0 ? 'Today' : dDate.toLocaleDateString([], { weekday: 'short' });
      const fullDateFormatted = dDate.toLocaleDateString([], { month: 'short', day: 'numeric' });

      const dCode = daily.weather_code ? daily.weather_code[i] ?? 0 : 0;
      const { label: dLabel } = interpretWMOCode(dCode, true);

      const maxC = Math.round(daily.temperature_2m_max[i]);
      const minC = Math.round(daily.temperature_2m_min[i]);

      let dSr = '06:00 AM';
      let dSs = '07:30 PM';
      if (daily.sunrise && daily.sunrise[i]) {
        dSr = new Date(daily.sunrise[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
      }
      if (daily.sunset && daily.sunset[i]) {
        dSs = new Date(daily.sunset[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
      }

      dailyList.push({
        date: daily.time[i],
        dayName,
        fullDateFormatted,
        weatherCode: dCode,
        weatherLabel: dLabel,
        maxTempC: maxC,
        minTempC: minC,
        maxTempF: cToF(maxC),
        minTempF: cToF(minC),
        rainProbMax: daily.precipitation_probability_max ? daily.precipitation_probability_max[i] ?? 0 : 0,
        precipitationSum: daily.precipitation_sum ? Math.round((daily.precipitation_sum[i] ?? 0) * 10) / 10 : 0,
        maxWindKmh: Math.round(daily.wind_speed_10m_max ? daily.wind_speed_10m_max[i] ?? 0 : 0),
        uvIndexMax: daily.uv_index_max ? daily.uv_index_max[i] ?? 0 : 0,
        sunrise: dSr,
        sunset: dSs,
      });
    }
  }

  // Generate real weather alerts from actual metrics
  const alerts: WeatherAlert[] = [];

  if (currentUv >= 8) {
    alerts.push({
      id: 'uv-alert',
      title: 'Extreme UV Index Alert',
      description: `Current UV index is ${currentUv}. High radiation hazard — limit sun exposure and apply protective sunscreen.`,
      severity: 'danger',
      iconType: 'uv',
    });
  }

  if (windSpeedKmh >= 45) {
    alerts.push({
      id: 'wind-alert',
      title: 'High Wind Velocity Warning',
      description: `Wind gusts up to ${windSpeedKmh} km/h (${windSpeedMph} mph) detected in ${location.name}. Secure loose outdoor objects.`,
      severity: 'warning',
      iconType: 'wind',
    });
  }

  if (code >= 95) {
    alerts.push({
      id: 'storm-alert',
      title: 'Severe Thunderstorm Advisory',
      description: `Thunderstorms with potential localized electrical activity detected in the region. Seek indoor shelter.`,
      severity: 'danger',
      iconType: 'storm',
    });
  } else if (code >= 65 || (dailyList[0] && dailyList[0].precipitationSum >= 15)) {
    alerts.push({
      id: 'rain-alert',
      title: 'Heavy Rainfall Warning',
      description: `Substantial precipitation reported (${current.precipitation ?? 0} mm). Drive carefully and avoid low-lying roads.`,
      severity: 'warning',
      iconType: 'rain',
    });
  }

  if (tempC <= 0) {
    alerts.push({
      id: 'freeze-alert',
      title: 'Sub-Zero Freezing Advisory',
      description: `Surface temperatures are below freezing (${tempC}°C). Road surfaces may become icy.`,
      severity: 'warning',
      iconType: 'temp',
    });
  }

  return {
    location,
    current: {
      tempC,
      tempF,
      feelsLikeC,
      feelsLikeF,
      weatherCode: code,
      weatherLabel,
      conditionType,
      isDay,
      humidity,
      windSpeedKmh,
      windSpeedMph,
      windDirectionDeg: windDirDeg,
      windDirectionCardinal: windDirCardinal,
      pressureHpa,
      uvIndex: currentUv,
      visibilityKm,
      visibilityMiles,
      precipitationMm: current.precipitation ?? 0,
      cloudCoverPercent: currentCloudCover,
      sunriseTime,
      sunsetTime,
      formattedTime,
      formattedDate,
    },
    hourly: hourlyList,
    daily: dailyList,
    alerts,
  };
}
