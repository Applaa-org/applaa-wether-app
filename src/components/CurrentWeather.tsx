import { Cloud, Droplets, Wind, Eye, Gauge, Sun, Sunrise, Sunset } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WeatherData } from '@/data/weather';

interface CurrentWeatherProps {
  weather: WeatherData;
}

export default function CurrentWeather({ weather }: CurrentWeatherProps) {
  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-0 shadow-xl">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-gray-800">
              {weather.location}, {weather.country}
            </CardTitle>
            <p className="text-gray-600 text-sm mt-1">
              Last updated: {weather.lastUpdated}
            </p>
          </div>
          <div className="text-6xl">{weather.icon}</div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="text-5xl font-bold text-gray-800">
                {weather.temperature}°F
              </div>
              <div className="text-gray-600">
                <div>Feels like</div>
                <div className="text-xl font-semibold">{weather.feelsLike}°F</div>
              </div>
            </div>
            <div className="text-lg font-medium text-gray-700">
              {weather.condition}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 bg-white/60 rounded-lg p-3">
              <Droplets className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-xs text-gray-600">Humidity</div>
                <div className="font-semibold">{weather.humidity}%</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 bg-white/60 rounded-lg p-3">
              <Wind className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-xs text-gray-600">Wind</div>
                <div className="font-semibold">{weather.windSpeed} mph</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 bg-white/60 rounded-lg p-3">
              <Gauge className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-xs text-gray-600">Pressure</div>
                <div className="font-semibold">{weather.pressure} mb</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 bg-white/60 rounded-lg p-3">
              <Eye className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-xs text-gray-600">Visibility</div>
                <div className="font-semibold">{weather.visibility} mi</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sunrise className="w-5 h-5 text-orange-500" />
              <div>
                <div className="text-xs text-gray-600">Sunrise</div>
                <div className="font-semibold">{weather.sunrise}</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Sunset className="w-5 h-5 text-orange-500" />
              <div>
                <div className="text-xs text-gray-600">Sunset</div>
                <div className="font-semibold">{weather.sunset}</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Sun className="w-5 h-5 text-yellow-500" />
              <div>
                <div className="text-xs text-gray-600">UV Index</div>
                <div className="font-semibold">{weather.uvIndex}</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}