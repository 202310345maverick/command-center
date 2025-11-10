'use client';

import { Cloud, CloudRain, Sun, CloudSnow, CloudDrizzle } from 'lucide-react';
import { weatherData } from '@/lib/data';
import { formatTime } from '@/lib/utils';

export default function WeatherWidget() {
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

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Conditions</h3>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {getWeatherIcon(weatherData.condition)}
          <div>
            <p className="text-2xl font-bold text-gray-900">{weatherData.temperature}°C</p>
            <p className="text-gray-600 capitalize">{weatherData.condition}</p>
          </div>
        </div>
        
        <div className="text-right text-sm text-gray-600">
          <p>Humidity: {weatherData.humidity}%</p>
          <p>Wind: {weatherData.windSpeed} km/h</p>
        </div>
      </div>
      
      {weatherData.alerts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <h4 className="font-semibold text-yellow-800 mb-1">Active Weather Alerts</h4>
          <ul className="text-yellow-700 text-sm space-y-1">
            {weatherData.alerts.map((alert, index) => (
              <li key={index}>• {alert}</li>
            ))}
          </ul>
        </div>
      )}
      
      <p className="text-gray-500 text-xs mt-3">
        Last updated: {formatTime(weatherData.updatedAt)}
      </p>
    </div>
  );
}