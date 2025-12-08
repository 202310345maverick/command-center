// WeatherWidget.tsx
'use client';

import { Cloud, CloudRain, Sun, CloudSnow, CloudDrizzle } from 'lucide-react';
import { formatTime } from '@/lib/utils';
import { WeatherData } from '@/types';

interface WeatherWidgetProps {
  weather?: WeatherData; // Make it optional
}

// Default weather data for fallback
const defaultWeather: WeatherData = {
  temperature: 25,
  condition: 'clear',
  humidity: 65,
  windSpeed: 10,
  alerts: [],
  updatedAt: new Date()
};

export default function WeatherWidget({ weather = defaultWeather }: WeatherWidgetProps) { // Provide default
  const getWeatherIcon = (condition: string) => {
    const icons = {
      clear: Sun,
      cloudy: Cloud,
      rain: CloudRain,
      storm: CloudDrizzle,
      fog: CloudSnow
    };
    const IconComponent = icons[condition as keyof typeof icons] || Cloud;
    return <IconComponent size={24} />;
  };

  // Handle case where weather might still be undefined (extra safety)
  if (!weather) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Conditions</h3>
        <div className="flex items-center justify-center h-32">
          <p className="text-gray-500">Loading weather data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Conditions</h3>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {getWeatherIcon(weather.condition)}
          <div>
            <p className="text-2xl font-bold text-gray-900">{weather.temperature}°C</p>
            <p className="text-gray-600 capitalize">{weather.condition}</p>
          </div>
        </div>
        
        <div className="text-right text-sm text-gray-600">
          <p>Humidity: {weather.humidity}%</p>
          <p>Wind: {weather.windSpeed} km/h</p>
        </div>
      </div>
      
      {weather.alerts && weather.alerts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <h4 className="font-semibold text-yellow-800 mb-1">Active Weather Alerts</h4>
          <ul className="text-yellow-700 text-sm space-y-1">
            {weather.alerts.map((alert, index) => (
              <li key={index}>• {alert}</li>
            ))}
          </ul>
        </div>
      )}
      
      <p className="text-gray-500 text-xs mt-3">
        Last updated: {formatTime(weather.updatedAt)}
      </p>
    </div>
  );
}